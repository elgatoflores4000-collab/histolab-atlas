import type { PixelMaskRecipe, StainFilter } from '../types/atlas';

export interface HedPixel {
  /** Hematoxylin optical density (purple/blue nuclei) */
  h: number;
  /** Eosin optical density (pink/magenta cytoplasm, collagen, elastic fibers) */
  e: number;
  /** Residual optical density */
  d: number;
  /** Relative luminance (0..1, 1 = pure white lumen) */
  l: number;
  /** Color chroma / saturation proxy (0..1) */
  c: number;
  /** Red-minus-green normalized contrast (useful for vivid magenta/eosin elastic lamina & intercalated discs) */
  rg: number;
}

export interface SlidePixelAnalysis {
  width: number;
  height: number;
  h: Float32Array;
  e: Float32Array;
  l: Float32Array;
  c: Float32Array;
  rg: Float32Array;
  sobel: Float32Array;
  /** 1 = featureless condenser background glass / open unstained lumen detected adaptively per slide */
  bgGlass?: Uint8Array;
}

export interface MaskComputationResult {
  width: number;
  height: number;
  /** 0 = outside, 1 = interior mask pixel, 2 = crisp organic boundary pixel */
  mask: Uint8Array;
  pixelCount: number;
  coveragePct: number;
}

/**
 * Exact Ruifrok & Johnston (2001) H&E Beer-Lambert optical stain deconvolution.
 * Pure math — zero DOM dependency.
 */
export function rgbToHed(r: number, g: number, b: number): HedPixel {
  const rn = Math.max(1, Math.min(255, r)) / 255;
  const gn = Math.max(1, Math.min(255, g)) / 255;
  const bn = Math.max(1, Math.min(255, b)) / 255;

  const odR = -Math.log10(rn);
  const odG = -Math.log10(gn);
  const odB = -Math.log10(bn);

  const hRaw = 1.87798274 * odR - 0.06590806 * odG - 0.60190736 * odB;
  const eRaw = -1.00767869 * odR + 1.13473037 * odG - 0.48041419 * odB;
  const dRaw = -0.55611582 * odR - 0.13552180 * odG + 1.57358807 * odB;

  const maxCh = Math.max(rn, gn, bn);
  const minCh = Math.min(rn, gn, bn);
  const l = 0.2126 * rn + 0.7152 * gn + 0.0722 * bn;
  const c = maxCh - minCh;
  const rg = Math.max(0, rn - gn);

  return {
    h: Math.max(0, hRaw),
    e: Math.max(0, eRaw),
    d: Math.max(0, dRaw),
    l,
    c,
    rg,
  };
}

/**
 * Detects featureless empty microscope slide glass / open lumen even on slides photographed
 * with blue-tinted LED condensers or dimmed tungsten bulbs (where empty glass has l = 0.46..0.88 and e ~ 0).
 */
function detectSlideCondenserGlass(
  width: number,
  height: number,
  h: Float32Array,
  e: Float32Array,
  l: Float32Array,
  c: Float32Array,
  sobel: Float32Array
): Uint8Array {
  const total = width * height;
  const bgGlass = new Uint8Array(total);
  if (total < 400) return bgGlass;

  // Compute 96th-percentile luminance via 256-bin histogram
  const hist = new Int32Array(256);
  for (let i = 0; i < total; i++) {
    const bin = Math.max(0, Math.min(255, Math.floor(l[i] * 255)));
    hist[bin]++;
  }
  const targetRank = Math.floor(total * 0.96);
  let acc = 0;
  let p96Bin = 255;
  for (let b = 0; b < 256; b++) {
    acc += hist[b];
    if (acc >= targetRank) {
      p96Bin = b;
      break;
    }
  }
  const p96L = p96Bin / 255;
  const minFlatLum = Math.max(0.42, p96L - 0.10);

  // Candidate featureless condenser glass cores: bright relative to slide, near-zero eosin, optically flat
  const flatCore = new Uint8Array(total);
  for (let y = 1; y < height - 1; y++) {
    const row = y * width;
    for (let x = 1; x < width - 1; x++) {
      const i = row + x;
      if (l[i] < minFlatLum || e[i] > 0.038 || c[i] > 0.175 || sobel[i] > 0.038) continue;
      const avgSob =
        (sobel[i - width - 1] +
          sobel[i - width] +
          sobel[i - width + 1] +
          sobel[i - 1] +
          sobel[i] +
          sobel[i + 1] +
          sobel[i + width - 1] +
          sobel[i + width] +
          sobel[i + width + 1]) /
        9;
      if (avgSob <= 0.034) {
        flatCore[i] = 1;
      }
    }
  }

  // Keep only coherent flat glass patches (>= 0.15% of slide area, min 120px) and grow each from its own local mean
  const minPatchPx = Math.max(120, Math.round(total * 0.0015));
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  const growQueue = new Int32Array(total);

  for (let i = 0; i < total; i++) {
    if (!flatCore[i] || visited[i]) continue;
    let qHead = 0;
    let qTail = 0;
    visited[i] = 1;
    queue[qTail++] = i;

    while (qHead < qTail) {
      const curr = queue[qHead++];
      const cx = curr % width;
      const cy = (curr - cx) / width;
      if (cx > 0 && flatCore[curr - 1] && !visited[curr - 1]) {
        visited[curr - 1] = 1;
        queue[qTail++] = curr - 1;
      }
      if (cx < width - 1 && flatCore[curr + 1] && !visited[curr + 1]) {
        visited[curr + 1] = 1;
        queue[qTail++] = curr + 1;
      }
      if (cy > 0 && flatCore[curr - width] && !visited[curr - width]) {
        visited[curr - width] = 1;
        queue[qTail++] = curr - width;
      }
      if (cy < height - 1 && flatCore[curr + width] && !visited[curr + width]) {
        visited[curr + width] = 1;
        queue[qTail++] = curr + width;
      }
    }

    if (qTail < minPatchPx) continue;

    let gHead = 0;
    let gTail = 0;
    let sumH = 0,
      sumE = 0,
      sumL = 0,
      sumC = 0;

    for (let k = 0; k < qTail; k++) {
      const p = queue[k];
      bgGlass[p] = 1;
      growQueue[gTail++] = p;
      sumH += h[p];
      sumE += e[p];
      sumL += l[p];
      sumC += c[p];
    }

    const refH = sumH / qTail;
    const refE = sumE / qTail;
    const refL = sumL / qTail;
    const refC = sumC / qTail;

    // Region-grow this flat glass patch up to cellular/epithelial edge barrier
    while (gHead < gTail) {
      const curr = growQueue[gHead++];
      const cx = curr % width;
      const cy = (curr - cx) / width;
      const n0 = cx > 0 ? curr - 1 : -1;
      const n1 = cx < width - 1 ? curr + 1 : -1;
      const n2 = cy > 0 ? curr - width : -1;
      const n3 = cy < height - 1 ? curr + width : -1;
      const ns = [n0, n1, n2, n3];
      for (let k = 0; k < 4; k++) {
        const n = ns[k];
        if (n < 0 || bgGlass[n]) continue;
        if (e[n] > 0.052 || sobel[n] > 0.085) continue;
        const dh = (h[n] - refH) * 1.1;
        const de = (e[n] - refE) * 1.3;
        const dl = (l[n] - refL) * 1.15;
        const dc = (c[n] - refC) * 0.85;
        if (dh * dh + de * de + dl * dl + dc * dc <= 0.085 * 0.085) {
          bgGlass[n] = 1;
          growQueue[gTail++] = n;
        }
      }
    }
  }

  return bgGlass;
}

/**
 * Precomputes Ruifrok-Johnston H&E channels + Sobel edge magnitude map for an RGBA buffer.
 * Runs in < 12ms for a 480x270 slide analysis buffer.
 */
export function analyzeSlidePixels(
  rgba: Uint8ClampedArray,
  width: number,
  height: number
): SlidePixelAnalysis {
  const total = width * height;
  const h = new Float32Array(total);
  const e = new Float32Array(total);
  const l = new Float32Array(total);
  const c = new Float32Array(total);
  const rg = new Float32Array(total);
  const sobel = new Float32Array(total);

  for (let i = 0; i < total; i++) {
    const idx = i * 4;
    const hed = rgbToHed(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
    h[i] = hed.h;
    e[i] = hed.e;
    l[i] = hed.l;
    c[i] = hed.c;
    rg[i] = hed.rg;
  }

  // Sobel gradient on combined optical intensity (luminance + H&E stain transition)
  for (let y = 1; y < height - 1; y++) {
    const rowUp = (y - 1) * width;
    const rowMid = y * width;
    const rowDn = (y + 1) * width;
    for (let x = 1; x < width - 1; x++) {
      const sample = (p: number) => l[p] * 0.65 - h[p] * 0.25 - e[p] * 0.25;
      const tl = sample(rowUp + x - 1);
      const tc = sample(rowUp + x);
      const tr = sample(rowUp + x + 1);
      const ml = sample(rowMid + x - 1);
      const mr = sample(rowMid + x + 1);
      const bl = sample(rowDn + x - 1);
      const bc = sample(rowDn + x);
      const br = sample(rowDn + x + 1);

      const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      sobel[rowMid + x] = Math.min(1.5, Math.hypot(gx, gy) * 0.5);
    }
  }

  const bgGlass = detectSlideCondenserGlass(width, height, h, e, l, c, sobel);

  return { width, height, h, e, l, c, rg, sobel, bgGlass };
}

function pctToPx(pct: number, size: number): number {
  return Math.max(0, Math.min(size - 1, Math.round((pct / 100) * (size - 1))));
}

function getRoiBounds(recipe: PixelMaskRecipe, width: number, height: number) {
  if (!recipe.roi) {
    return { x0: 0, y0: 0, x1: width - 1, y1: height - 1 };
  }
  const x0 = pctToPx(recipe.roi.x, width);
  const y0 = pctToPx(recipe.roi.y, height);
  const x1 = pctToPx(recipe.roi.x + recipe.roi.w, width);
  const y1 = pctToPx(recipe.roi.y + recipe.roi.h, height);
  return {
    x0: Math.min(x0, x1),
    y0: Math.min(y0, y1),
    x1: Math.max(x0, x1),
    y1: Math.max(y0, y1),
  };
}

function matchesStainFilter(
  analysis: SlidePixelAnalysis,
  idx: number,
  filter: StainFilter | undefined,
  recipe: PixelMaskRecipe
): boolean {
  const hv = analysis.h[idx];
  const ev = analysis.e[idx];
  const lv = analysis.l[idx];
  const cv = analysis.c[idx];
  const rgv = analysis.rg[idx];

  if (recipe.minH !== undefined && hv < recipe.minH) return false;
  if (recipe.maxH !== undefined && hv > recipe.maxH) return false;
  if (recipe.minE !== undefined && ev < recipe.minE) return false;
  if (recipe.maxE !== undefined && ev > recipe.maxE) return false;
  if (recipe.minL !== undefined && lv < recipe.minL) return false;
  if (recipe.maxL !== undefined && lv > recipe.maxL) return false;
  if (recipe.minC !== undefined && cv < recipe.minC) return false;
  if (recipe.maxC !== undefined && cv > recipe.maxC) return false;

  const lumenCut = recipe.lumenMinLum ?? 0.88;

  switch (filter ?? 'any') {
    case 'any':
      return true;
    case 'lumen-white':
      return lv >= lumenCut && cv <= 0.14;
    case 'any-tissue':
      return !(lv >= lumenCut && cv <= 0.12);
    case 'hematoxylin':
      return hv >= 0.18 && hv >= ev * 0.72 && lv <= 0.78;
    case 'eosin-pink':
      return ev >= 0.08 && lv <= 0.85 && hv < 0.34;
    case 'magenta-dark':
      return ev >= 0.19 && rgv >= 0.16 && lv <= 0.72;
    case 'pale-connective':
      return lv >= 0.68 && lv <= 0.96 && ev <= 0.18 && hv <= 0.22;
    case 'adipose-clear':
      return lv >= 0.84 && cv <= 0.14;
    default:
      return true;
  }
}

function sampleSeedProfile(
  analysis: SlidePixelAnalysis,
  sx: number,
  sy: number,
  predicate?: (idx: number) => boolean
) {
  const { width, height, h, e, l, c } = analysis;
  let sumH = 0;
  let sumE = 0;
  let sumL = 0;
  let sumC = 0;
  let count = 0;

  for (let dy = -2; dy <= 2; dy++) {
    const ny = sy + dy;
    if (ny < 0 || ny >= height) continue;
    for (let dx = -2; dx <= 2; dx++) {
      const nx = sx + dx;
      if (nx < 0 || nx >= width) continue;
      const idx = ny * width + nx;
      if (predicate && !predicate(idx)) continue;
      sumH += h[idx];
      sumE += e[idx];
      sumL += l[idx];
      sumC += c[idx];
      count++;
    }
  }

  if (count === 0) {
    const fallbackIdx = sy * width + sx;
    return {
      h: h[fallbackIdx],
      e: e[fallbackIdx],
      l: l[fallbackIdx],
      c: c[fallbackIdx],
    };
  }

  return {
    h: sumH / count,
    e: sumE / count,
    l: sumL / count,
    c: sumC / count,
  };
}

function opticalDistance(
  analysis: SlidePixelAnalysis,
  idx: number,
  ref: { h: number; e: number; l: number; c: number }
): number {
  const dh = (analysis.h[idx] - ref.h) * 1.15;
  const de = (analysis.e[idx] - ref.e) * 1.25;
  const dl = (analysis.l[idx] - ref.l) * 1.15;
  const dc = (analysis.c[idx] - ref.c) * 0.8;
  return Math.sqrt(dh * dh + de * de + dl * dl + dc * dc);
}

/**
 * Floods a connected lumen (or color-matched colloid) starting from seed points,
 * then runs multi-source BFS distance transform outward into adjacent tissue.
 */
function runBoundaryRibbon(
  analysis: SlidePixelAnalysis,
  recipe: PixelMaskRecipe
): Uint8Array {
  const { width, height, l, c } = analysis;
  const total = width * height;
  const raw = new Uint8Array(total);
  const lumenMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const seeds = recipe.lumenSeeds && recipe.lumenSeeds.length > 0 ? recipe.lumenSeeds : [[50, 10]];
  const lumenMinLum = recipe.lumenMinLum ?? 0.87;
  const seedTarget = recipe.seedTarget ?? 'white-lumen';
  const colorTol = recipe.stainTolerance ?? 0.22;

  for (const [sxPct, syPct] of seeds) {
    const sx = pctToPx(sxPct, width);
    const sy = pctToPx(syPct, height);
    const startIdx = sy * width + sx;
    const ref = sampleSeedProfile(analysis, sx, sy);

    // Local BFS per seed (shares lumenMask so multiple seeds merge cleanly)
    let localHead = tail;
    if (!lumenMask[startIdx]) {
      lumenMask[startIdx] = 1;
      queue[tail++] = startIdx;
    }

    while (localHead < tail) {
      const curr = queue[localHead++];
      const cx = curr % width;
      const cy = (curr - cx) / width;

      const neighbors = [
        cx > 0 ? curr - 1 : -1,
        cx < width - 1 ? curr + 1 : -1,
        cy > 0 ? curr - width : -1,
        cy < height - 1 ? curr + width : -1,
      ];

      for (const n of neighbors) {
        if (n < 0 || lumenMask[n]) continue;
        if (seedTarget === 'white-lumen') {
          if (l[n] >= lumenMinLum && c[n] <= 0.16) {
            lumenMask[n] = 1;
            queue[tail++] = n;
          }
        } else {
          // color-match (e.g., smooth eosinophilic colloid inside thyroid follicles)
          if (
            opticalDistance(analysis, n, ref) <= colorTol &&
            analysis.sobel[n] <= (recipe.edgeBarrier ?? 0.26)
          ) {
            lumenMask[n] = 1;
            queue[tail++] = n;
          }
        }
      }
    }
  }

  // Multi-source BFS outward from lumen boundary pixels into adjacent tissue
  const dist = new Int16Array(total);
  dist.fill(-1);
  head = 0;
  tail = 0;

  for (let i = 0; i < total; i++) {
    if (!lumenMask[i]) continue;
    const cx = i % width;
    const cy = (i - cx) / width;
    const touchesTissue =
      (cx > 0 && !lumenMask[i - 1]) ||
      (cx < width - 1 && !lumenMask[i + 1]) ||
      (cy > 0 && !lumenMask[i - width]) ||
      (cy < height - 1 && !lumenMask[i + width]);
    if (touchesTissue) {
      dist[i] = 0;
      queue[tail++] = i;
    }
  }

  const maxDist = Math.max(1, Math.round(recipe.maxDistPx ?? 10));
  const minDist = Math.max(1, Math.round(recipe.minDistPx ?? 1));

  while (head < tail) {
    const curr = queue[head++];
    const d = dist[curr];
    if (d >= maxDist) continue;

    const cx = curr % width;
    const cy = (curr - cx) / width;

    const neighbors = [
      cx > 0 ? curr - 1 : -1,
      cx < width - 1 ? curr + 1 : -1,
      cy > 0 ? curr - width : -1,
      cy < height - 1 ? curr + width : -1,
    ];

    for (const n of neighbors) {
      if (n < 0 || lumenMask[n] || dist[n] !== -1) continue;
      dist[n] = d + 1;
      queue[tail++] = n;
    }
  }

  const { x0, y0, x1, y1 } = getRoiBounds(recipe, width, height);
  const filter = recipe.stainFilter ?? 'any-tissue';

  for (let y = y0; y <= y1; y++) {
    const row = y * width;
    for (let x = x0; x <= x1; x++) {
      const idx = row + x;
      const d = dist[idx];
      if (d >= minDist && d <= maxDist) {
        if (matchesStainFilter(analysis, idx, filter, recipe)) {
          raw[idx] = 1;
        }
      }
    }
  }

  return raw;
}

/**
 * Bounded anatomical layer segmentation (ideal for subendocardium + Purkinje fibers,
 * lamina propria, or any intermediate histological band lying between a luminal monolayer
 * and a dense eosinophilic muscular wall).
 *
 * 1. Floods lumen identically to boundary-ribbon.
 * 2. Computes outward BFS distance from lumen up to maxDistPx, stopping wavefront expansion
 *    whenever it encounters the dense eosinophilic barrier (e.g. compact myocardium where
 *    e >= barrierMinE && l <= barrierMaxL) once past minDistPx.
 * 3. Retains the entire pale/intermediate layer including embedded purple Purkinje/fibroblast nuclei
 *    without spilling into the lumen OR invading the dense muscular tunic.
 */
function runBoundedLayer(
  analysis: SlidePixelAnalysis,
  recipe: PixelMaskRecipe
): Uint8Array {
  const { width, height, l, c, e, h } = analysis;
  const total = width * height;
  const raw = new Uint8Array(total);
  const lumenMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const seeds = recipe.lumenSeeds && recipe.lumenSeeds.length > 0 ? recipe.lumenSeeds : [[50, 10]];
  const lumenMinLum = recipe.lumenMinLum ?? 0.87;
  const seedTarget = recipe.seedTarget ?? 'white-lumen';
  const colorTol = recipe.stainTolerance ?? 0.22;

  for (const [sxPct, syPct] of seeds) {
    const sx = pctToPx(sxPct, width);
    const sy = pctToPx(syPct, height);
    const startIdx = sy * width + sx;
    const ref = sampleSeedProfile(analysis, sx, sy);

    let localHead = tail;
    if (!lumenMask[startIdx]) {
      lumenMask[startIdx] = 1;
      queue[tail++] = startIdx;
    }

    while (localHead < tail) {
      const curr = queue[localHead++];
      const cx = curr % width;
      const cy = (curr - cx) / width;

      const neighbors = [
        cx > 0 ? curr - 1 : -1,
        cx < width - 1 ? curr + 1 : -1,
        cy > 0 ? curr - width : -1,
        cy < height - 1 ? curr + width : -1,
      ];

      for (const n of neighbors) {
        if (n < 0 || lumenMask[n]) continue;
        if (seedTarget === 'white-lumen') {
          if (l[n] >= lumenMinLum && c[n] <= 0.16) {
            lumenMask[n] = 1;
            queue[tail++] = n;
          }
        } else if (
          opticalDistance(analysis, n, ref) <= colorTol &&
          analysis.sobel[n] <= (recipe.edgeBarrier ?? 0.26)
        ) {
          lumenMask[n] = 1;
          queue[tail++] = n;
        }
      }
    }
  }

  // Multi-source BFS outward from lumen perimeter, blocked by dense compact muscle barrier
  const dist = new Int16Array(total);
  dist.fill(-1);
  head = 0;
  tail = 0;

  for (let i = 0; i < total; i++) {
    if (!lumenMask[i]) continue;
    const cx = i % width;
    const cy = (i - cx) / width;
    const touchesTissue =
      (cx > 0 && !lumenMask[i - 1]) ||
      (cx < width - 1 && !lumenMask[i + 1]) ||
      (cy > 0 && !lumenMask[i - width]) ||
      (cy < height - 1 && !lumenMask[i + width]);
    if (touchesTissue) {
      dist[i] = 0;
      queue[tail++] = i;
    }
  }

  const minDist = Math.max(1, Math.round(recipe.minDistPx ?? 6));
  const maxDist = Math.max(minDist + 2, Math.round(recipe.maxDistPx ?? 46));
  const barrierMinE = recipe.barrierMinE ?? 0.175;
  const barrierMaxL = recipe.barrierMaxL ?? 0.68;

  // Compact dense eosinophilic myocardium forms a solid 3x3 high-eosin front (never triggered by a thin 1-2px collagen strand)
  const isMusclePixel = (p: number) =>
    e[p] >= barrierMinE && l[p] <= barrierMaxL && h[p] < e[p] * 1.15;

  const isDenseMuscleBarrier = (idx: number) => {
    const px = idx % width;
    const py = (idx - px) / width;
    if (px <= 0 || px >= width - 1 || py <= 0 || py >= height - 1) {
      return isMusclePixel(idx);
    }
    let hits = 0;
    for (let dy = -1; dy <= 1; dy++) {
      const row = (py + dy) * width;
      for (let dx = -1; dx <= 1; dx++) {
        if (isMusclePixel(row + px + dx)) hits++;
      }
    }
    return hits >= 6;
  };

  while (head < tail) {
    const curr = queue[head++];
    const d = dist[curr];
    if (d >= maxDist) continue;

    const cx = curr % width;
    const cy = (curr - cx) / width;

    const neighbors = [
      cx > 0 ? curr - 1 : -1,
      cx < width - 1 ? curr + 1 : -1,
      cy > 0 ? curr - width : -1,
      cy < height - 1 ? curr + width : -1,
    ];

    for (const n of neighbors) {
      if (n < 0 || lumenMask[n] || dist[n] !== -1) continue;
      const nextDist = d + 1;
      // Past the subendothelial strip, stop organically at the solid compact myocardium front
      if (nextDist >= minDist + 5 && isDenseMuscleBarrier(n)) {
        continue;
      }
      dist[n] = nextDist;
      queue[tail++] = n;
    }
  }

  const { x0, y0, x1, y1 } = getRoiBounds(recipe, width, height);
  const filter = recipe.stainFilter ?? 'any';

  for (let y = y0; y <= y1; y++) {
    const row = y * width;
    for (let x = x0; x <= x1; x++) {
      const idx = row + x;
      const d = dist[idx];
      if (d >= minDist && d <= maxDist) {
        if (matchesStainFilter(analysis, idx, filter, recipe)) {
          raw[idx] = 1;
        }
      }
    }
  }

  return raw;
}

/**
 * Seeded optical stain-watershed region growing with Sobel edge barrier and negative-seed guards.
 */
function runStainWatershed(
  analysis: SlidePixelAnalysis,
  recipe: PixelMaskRecipe
): Uint8Array {
  const { width, height, l, c, sobel } = analysis;
  const total = width * height;
  const raw = new Uint8Array(total);
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);

  const { x0, y0, x1, y1 } = getRoiBounds(recipe, width, height);
  const posSeeds = recipe.positiveSeeds && recipe.positiveSeeds.length > 0 ? recipe.positiveSeeds : [[50, 50]];
  const negSeeds = (recipe.negativeSeeds ?? []).map(([nx, ny]) => ({
    x: pctToPx(nx, width),
    y: pctToPx(ny, height),
  }));
  const tolerance = recipe.stainTolerance ?? 0.24;
  const edgeBarrier = recipe.edgeBarrier ?? 0.34;
  const excludeLumen = recipe.excludeLumen ?? false;
  const lumenMinLum = recipe.lumenMinLum ?? 0.89;
  const filter = recipe.stainFilter ?? 'any';

  for (const [sxPct, syPct] of posSeeds) {
    const sx = pctToPx(sxPct, width);
    const sy = pctToPx(syPct, height);
    const matchesPixel = (idx: number) => {
      if (excludeLumen && l[idx] >= lumenMinLum && c[idx] <= 0.13) return false;
      return matchesStainFilter(analysis, idx, filter, recipe);
    };
    const ref = sampleSeedProfile(analysis, sx, sy, matchesPixel);

    let head = 0;
    let tail = 0;

    // Ignite from all matching pixels inside a small 5x5 patch around the seed
    for (let dy = -2; dy <= 2; dy++) {
      const ny = sy + dy;
      if (ny < y0 || ny > y1) continue;
      for (let dx = -2; dx <= 2; dx++) {
        const nx = sx + dx;
        if (nx < x0 || nx > x1) continue;
        const pIdx = ny * width + nx;
        if (!visited[pIdx] && matchesPixel(pIdx)) {
          visited[pIdx] = 1;
          raw[pIdx] = 1;
          queue[tail++] = pIdx;
        }
      }
    }

    if (tail === 0) {
      const startIdx = sy * width + sx;
      if (!visited[startIdx]) {
        visited[startIdx] = 1;
        raw[startIdx] = 1;
        queue[tail++] = startIdx;
      }
    }

    while (head < tail) {
      const curr = queue[head++];
      const cx = curr % width;
      const cy = (curr - cx) / width;

      const neighbors = [
        cx > x0 ? curr - 1 : -1,
        cx < x1 ? curr + 1 : -1,
        cy > y0 ? curr - width : -1,
        cy < y1 ? curr + width : -1,
      ];

      for (const n of neighbors) {
        if (n < 0 || visited[n]) continue;
        visited[n] = 1;

        if (excludeLumen && l[n] >= lumenMinLum && c[n] <= 0.13) continue;
        if (!matchesStainFilter(analysis, n, filter, recipe)) continue;

        const nx = n % width;
        const ny = (n - nx) / width;

        // Voronoi negative-seed guard: never invade territory closer to a negative exclusion seed
        let blockedByNeg = false;
        if (negSeeds.length > 0) {
          const dPos = (nx - sx) * (nx - sx) + (ny - sy) * (ny - sy);
          for (const neg of negSeeds) {
            const dNeg = (nx - neg.x) * (nx - neg.x) + (ny - neg.y) * (ny - neg.y);
            if (dNeg < dPos * 0.35) {
              blockedByNeg = true;
              break;
            }
          }
        }
        if (blockedByNeg) continue;

        const dist = opticalDistance(analysis, n, ref);
        if (dist <= tolerance && sobel[n] <= edgeBarrier) {
          raw[n] = 1;
          queue[tail++] = n;
        }
      }
    }
  }

  return raw;
}

/**
 * Isolates fine 40x cellular details (basophilic nuclei, dark-magenta intercalated discs,
 * pale fibrous endomysium corridors, goblet cell vacuoles) by optical stain signature.
 */
function runCytologyStain(
  analysis: SlidePixelAnalysis,
  recipe: PixelMaskRecipe
): Uint8Array {
  const { width, height } = analysis;
  const total = width * height;
  const raw = new Uint8Array(total);
  const { x0, y0, x1, y1 } = getRoiBounds(recipe, width, height);

  const hasRadius =
    recipe.searchRadiusPct !== undefined &&
    recipe.positiveSeeds &&
    recipe.positiveSeeds.length > 0;
  const radiusPx = hasRadius ? ((recipe.searchRadiusPct ?? 12) / 100) * width : 0;
  const radiusSq = radiusPx * radiusPx;
  const seedPx = hasRadius
    ? (recipe.positiveSeeds ?? []).map(([sx, sy]) => ({
        x: pctToPx(sx, width),
        y: pctToPx(sy, height),
      }))
    : [];

  for (let y = y0; y <= y1; y++) {
    const row = y * width;
    for (let x = x0; x <= x1; x++) {
      if (hasRadius) {
        let nearSeed = false;
        for (const s of seedPx) {
          const dx = x - s.x;
          const dy = y - s.y;
          if (dx * dx + dy * dy <= radiusSq) {
            nearSeed = true;
            break;
          }
        }
        if (!nearSeed) continue;
      }

      const idx = row + x;
      if (matchesStainFilter(analysis, idx, recipe.stainFilter, recipe)) {
        raw[idx] = 1;
      }
    }
  }

  return raw;
}

/**
 * Applies interactive user `+` (include) or `-` (exclude) stain-aware local patches
 * so the user can surgically refine any mask on the live microscope.
 */
function applyUserRefinementSeeds(
  analysis: SlidePixelAnalysis,
  mask: Uint8Array,
  includeSeeds?: [number, number][],
  excludeSeeds?: [number, number][]
) {
  const { width, height } = analysis;
  const patchRadius = Math.max(10, Math.round(width * 0.045));
  const rSq = patchRadius * patchRadius;

  const paintPatch = (seeds: [number, number][], value: 0 | 1) => {
    const queue = new Int32Array(width * height);
    for (const [sxPct, syPct] of seeds) {
      const sx = pctToPx(sxPct, width);
      const sy = pctToPx(syPct, height);
      const startIdx = sy * width + sx;
      const ref = sampleSeedProfile(analysis, sx, sy);
      const visited = new Uint8Array(width * height);

      let head = 0;
      let tail = 0;
      visited[startIdx] = 1;
      mask[startIdx] = value;
      queue[tail++] = startIdx;

      while (head < tail) {
        const curr = queue[head++];
        const cx = curr % width;
        const cy = (curr - cx) / width;

        const neighbors = [
          cx > 0 ? curr - 1 : -1,
          cx < width - 1 ? curr + 1 : -1,
          cy > 0 ? curr - width : -1,
          cy < height - 1 ? curr + width : -1,
        ];

        for (const n of neighbors) {
          if (n < 0 || visited[n]) continue;
          visited[n] = 1;
          const nx = n % width;
          const ny = (n - nx) / width;
          const dSq = (nx - sx) * (nx - sx) + (ny - sy) * (ny - sy);
          if (dSq > rSq) continue;
          if (opticalDistance(analysis, n, ref) <= 0.22 && analysis.sobel[n] <= 0.36) {
            mask[n] = value;
            queue[tail++] = n;
          }
        }
      }
    }
  };

  if (includeSeeds && includeSeeds.length > 0) {
    paintPatch(includeSeeds, 1);
  }
  if (excludeSeeds && excludeSeeds.length > 0) {
    paintPatch(excludeSeeds, 0);
  }
}

/**
 * 3x3 morphological majority smoothing (closes 1px pinholes and removes isolated speckles).
 */
function smoothBinaryMask(mask: Uint8Array, width: number, height: number, passes: number): Uint8Array {
  let curr = mask;
  for (let p = 0; p < passes; p++) {
    const next = new Uint8Array(curr.length);
    for (let y = 1; y < height - 1; y++) {
      const row = y * width;
      for (let x = 1; x < width - 1; x++) {
        let sum = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const r = (y + dy) * width;
          for (let dx = -1; dx <= 1; dx++) {
            sum += curr[r + x + dx];
          }
        }
        next[row + x] = sum >= 5 ? 1 : 0;
      }
    }
    curr = next;
  }
  return curr;
}

/**
 * Connected-component area filter to eliminate salt-and-pepper specks or overly broad blobs.
 */
function filterComponentsByArea(
  mask: Uint8Array,
  width: number,
  height: number,
  minPx: number,
  maxPx?: number
): Uint8Array {
  const total = width * height;
  const visited = new Uint8Array(total);
  const out = new Uint8Array(total);
  const queue = new Int32Array(total);

  for (let i = 0; i < total; i++) {
    if (!mask[i] || visited[i]) continue;
    let head = 0;
    let tail = 0;
    visited[i] = 1;
    queue[tail++] = i;

    while (head < tail) {
      const curr = queue[head++];
      const cx = curr % width;
      const cy = (curr - cx) / width;

      const neighbors = [
        cx > 0 ? curr - 1 : -1,
        cx < width - 1 ? curr + 1 : -1,
        cy > 0 ? curr - width : -1,
        cy < height - 1 ? curr + width : -1,
      ];

      for (const n of neighbors) {
        if (n >= 0 && mask[n] && !visited[n]) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
    }

    if (tail >= minPx && (maxPx === undefined || tail <= maxPx)) {
      for (let k = 0; k < tail; k++) {
        out[queue[k]] = 1;
      }
    }
  }

  return out;
}

/**
 * Converts a binary mask (0/1) into a contour-annotated mask:
 * 0 = transparent, 1 = interior fill, 2 = 1px crisp organic perimeter.
 */
export function extractMaskOutline(
  binaryMask: Uint8Array,
  width: number,
  height: number
): { mask: Uint8Array; pixelCount: number } {
  const total = width * height;
  const out = new Uint8Array(total);
  let pixelCount = 0;

  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const idx = row + x;
      if (!binaryMask[idx]) continue;
      pixelCount++;

      const isBorder =
        x === 0 ||
        x === width - 1 ||
        y === 0 ||
        y === height - 1 ||
        !binaryMask[idx - 1] ||
        !binaryMask[idx + 1] ||
        !binaryMask[idx - width] ||
        !binaryMask[idx + width];

      out[idx] = isBorder ? 2 : 1;
    }
  }

  return { mask: out, pixelCount };
}

/**
 * Fast scanline polygon rasterizer for normalized [x%, y%] anatomical boundary polygons.
 */
function rasterizePolygon(
  polyPct: [number, number][],
  width: number,
  height: number
): Uint8Array {
  const out = new Uint8Array(width * height);
  const n = polyPct.length;
  if (n < 3) return out;

  const xs = new Float64Array(n);
  const ys = new Float64Array(n);
  let minY = height;
  let maxY = 0;

  for (let i = 0; i < n; i++) {
    xs[i] = (polyPct[i][0] / 100) * (width - 1);
    ys[i] = (polyPct[i][1] / 100) * (height - 1);
    if (ys[i] < minY) minY = ys[i];
    if (ys[i] > maxY) maxY = ys[i];
  }

  const yStart = Math.max(0, Math.floor(minY));
  const yEnd = Math.min(height - 1, Math.ceil(maxY));
  const nodes: number[] = [];

  for (let y = yStart; y <= yEnd; y++) {
    nodes.length = 0;
    const py = y + 0.5;
    let j = n - 1;
    for (let i = 0; i < n; i++) {
      const yi = ys[i];
      const yj = ys[j];
      if ((yi < py && yj >= py) || (yj < py && yi >= py)) {
        nodes.push(xs[i] + ((py - yi) / (yj - yi)) * (xs[j] - xs[i]));
      }
      j = i;
    }
    if (nodes.length < 2) continue;
    nodes.sort((a, b) => a - b);
    const row = y * width;
    for (let k = 0; k + 1 < nodes.length; k += 2) {
      const x0 = Math.max(0, Math.floor(nodes[k]));
      const x1 = Math.min(width - 1, Math.ceil(nodes[k + 1]));
      for (let x = x0; x <= x1; x++) {
        out[row + x] = 1;
      }
    }
  }

  return out;
}

/**
 * Rasterizes the union of clipPolygon and/or includePolygons into a single binary mask.
 */
function buildInclusionMask(
  recipe: PixelMaskRecipe,
  width: number,
  height: number
): Uint8Array | null {
  const polys: [number, number][][] = [];
  if (recipe.clipPolygon && recipe.clipPolygon.length >= 3) {
    polys.push(recipe.clipPolygon);
  }
  if (recipe.includePolygons && recipe.includePolygons.length > 0) {
    for (const p of recipe.includePolygons) {
      if (p.length >= 3) polys.push(p);
    }
  }
  if (polys.length === 0) return null;
  if (polys.length === 1) return rasterizePolygon(polys[0], width, height);

  const union = new Uint8Array(width * height);
  for (const poly of polys) {
    const r = rasterizePolygon(poly, width, height);
    for (let i = 0; i < union.length; i++) {
      if (r[i]) union[i] = 1;
    }
  }
  return union;
}

/**
 * Selects real H&E tissue pixels strictly inside one or more anatomical boundary polygons.
 * When preserveInterior is false, excludes exterior unstained white slide glass and large open lumens
 * along the exact stained cellular boundary while keeping tiny enclosed intra-tissue vacuoles solid.
 */
function runPolygonTissue(
  analysis: SlidePixelAnalysis,
  recipe: PixelMaskRecipe
): Uint8Array {
  const { width, height, l, c } = analysis;
  const total = width * height;
  const raw = new Uint8Array(total);
  const clip = buildInclusionMask(recipe, width, height);

  if (recipe.preserveInterior && clip) {
    raw.set(clip);
    return raw;
  }

  const filter: StainFilter = recipe.stainFilter ?? 'any-tissue';
  const hasExplicitBounds =
    recipe.minH !== undefined ||
    recipe.maxH !== undefined ||
    recipe.minE !== undefined ||
    recipe.maxE !== undefined ||
    recipe.minL !== undefined ||
    recipe.maxL !== undefined ||
    recipe.minC !== undefined ||
    recipe.maxC !== undefined;

  if (!clip || filter !== 'any-tissue' || hasExplicitBounds) {
    for (let i = 0; i < total; i++) {
      if (clip && !clip[i]) continue;
      if (matchesStainFilter(analysis, i, filter, recipe)) {
        raw[i] = 1;
      }
    }
    return raw;
  }

  const lumenThr = recipe.lumenMinLum ?? 0.895;
  const maxChroma = 0.088;
  const bgGlass = analysis.bgGlass;

  // Check if adaptive condenser glass contrasts cleanly against stained tissue inside this polygon
  let useAdaptiveGlass = false;
  if (bgGlass && (recipe.lumenMinLum === undefined || recipe.lumenMinLum <= 0.92)) {
    let glassCnt = 0,
      nonGlassCnt = 0,
      glassLumSum = 0,
      nonGlassLumSum = 0,
      nonGlassStainSum = 0,
      glassStainSum = 0;
    for (let i = 0; i < total; i++) {
      if (!clip[i]) continue;
      if (bgGlass[i]) {
        glassCnt++;
        glassLumSum += l[i];
        glassStainSum += analysis.h[i] + analysis.e[i];
      } else {
        nonGlassCnt++;
        nonGlassLumSum += l[i];
        nonGlassStainSum += analysis.h[i] + analysis.e[i];
      }
    }
    const totClip = glassCnt + nonGlassCnt;
    if (glassCnt > 20 && nonGlassCnt >= totClip * 0.08) {
      const meanGlassLum = glassLumSum / glassCnt;
      const meanTisLum = nonGlassLumSum / nonGlassCnt;
      const meanGlassStain = glassStainSum / glassCnt;
      const meanTisStain = nonGlassStainSum / nonGlassCnt;
      if (meanGlassLum - meanTisLum >= 0.045 || meanTisStain - meanGlassStain >= 0.045) {
        useAdaptiveGlass = true;
      }
    }
  }

  // Identify unstained white/condenser glass & open lumen pixels inside the polygon
  const isWhite = new Uint8Array(total);
  let clipCount = 0;
  let stainedCount = 0;
  for (let i = 0; i < total; i++) {
    if (!clip[i]) continue;
    clipCount++;
    if ((l[i] >= lumenThr && c[i] <= maxChroma) || (useAdaptiveGlass && bgGlass![i] === 1)) {
      isWhite[i] = 1;
    } else {
      stainedCount++;
    }
  }

  // Fallback for very pale structures (e.g. pale mucus or adipose) so masks never collapse
  if (clipCount > 0 && stainedCount / clipCount < 0.14) {
    for (let i = 0; i < total; i++) {
      if (!clip[i]) continue;
      if (!(l[i] >= 0.965 && c[i] <= 0.032)) {
        raw[i] = 1;
      }
    }
    return raw;
  }

  // Flood-fill white components inside clip: remove exterior white glass touching the polygon
  // edge AND open lumens (>= 45 px), while keeping tiny enclosed intra-tissue vacuoles solid.
  const visited = new Uint8Array(total);
  const excludeWhite = new Uint8Array(total);
  const queue = new Int32Array(total);
  const compPixels: number[] = [];

  const lumenAreaMinPx = Math.max(30, Math.round(total * 0.00035));

  for (let i = 0; i < total; i++) {
    if (!isWhite[i] || visited[i]) continue;
    let qHead = 0;
    let qTail = 0;
    queue[qTail++] = i;
    visited[i] = 1;
    compPixels.length = 0;
    let touchesPolygonEdge = false;

    while (qHead < qTail) {
      const idx = queue[qHead++];
      compPixels.push(idx);
      const x = idx % width;
      const y = (idx - x) / width;

      if (x === 0 || x === width - 1 || y === 0 || y === height - 1) {
        touchesPolygonEdge = true;
      }

      const n0 = x > 0 ? idx - 1 : -1;
      const n1 = x < width - 1 ? idx + 1 : -1;
      const n2 = y > 0 ? idx - width : -1;
      const n3 = y < height - 1 ? idx + width : -1;

      if (n0 >= 0) {
        if (!clip[n0]) touchesPolygonEdge = true;
        else if (isWhite[n0] && !visited[n0]) {
          visited[n0] = 1;
          queue[qTail++] = n0;
        }
      }
      if (n1 >= 0) {
        if (!clip[n1]) touchesPolygonEdge = true;
        else if (isWhite[n1] && !visited[n1]) {
          visited[n1] = 1;
          queue[qTail++] = n1;
        }
      }
      if (n2 >= 0) {
        if (!clip[n2]) touchesPolygonEdge = true;
        else if (isWhite[n2] && !visited[n2]) {
          visited[n2] = 1;
          queue[qTail++] = n2;
        }
      }
      if (n3 >= 0) {
        if (!clip[n3]) touchesPolygonEdge = true;
        else if (isWhite[n3] && !visited[n3]) {
          visited[n3] = 1;
          queue[qTail++] = n3;
        }
      }
    }

    if (touchesPolygonEdge || compPixels.length >= lumenAreaMinPx) {
      for (let k = 0; k < compPixels.length; k++) {
        excludeWhite[compPixels[k]] = 1;
      }
    }
  }

  // 1px epithelial edge-snapping pass: trim pale optical anti-aliasing fringe touching open lumen
  // so the dashed yellow border sits flush against the real stained apical cell membrane.
  const fringeLum = Math.max(0.82, lumenThr - 0.055);
  const fringeMask = new Uint8Array(total);
  for (let y = 1; y < height - 1; y++) {
    const row = y * width;
    for (let x = 1; x < width - 1; x++) {
      const idx = row + x;
      if (!clip[idx] || excludeWhite[idx]) continue;
      if (l[idx] >= fringeLum && c[idx] <= 0.115) {
        if (
          excludeWhite[idx - 1] ||
          excludeWhite[idx + 1] ||
          excludeWhite[idx - width] ||
          excludeWhite[idx + width]
        ) {
          fringeMask[idx] = 1;
        }
      }
    }
  }

  for (let i = 0; i < total; i++) {
    if (clip[i] && !excludeWhite[i] && !fringeMask[i]) {
      raw[i] = 1;
    }
  }
  return raw;
}

/**
 * Traces connected perimeter pixels (value 2) along each organic mask contour and alternates
 * dash pixels (value 2) and gap pixels (value 3) for crisp dashed anatomical outlines (línea-espacio-línea).
 */
export function applyDashedOutline(
  mask: Uint8Array,
  width: number,
  height: number,
  dashLen = 6,
  gapLen = 4
): Uint8Array {
  const out = new Uint8Array(mask);
  const visited = new Uint8Array(mask.length);
  const period = Math.max(2, dashLen + gapLen);

  // 8-neighborhood offsets ordered clockwise for smooth contour walking
  const dx = [1, 1, 0, -1, -1, -1, 0, 1];
  const dy = [0, 1, 1, 1, 0, -1, -1, -1];

  for (let i = 0; i < mask.length; i++) {
    if (mask[i] !== 2 || visited[i]) continue;

    // Walk along the connected perimeter chain to assign sequential arc-length indices
    let cur = i;
    let step = 0;
    const queue: number[] = [];

    while (cur !== -1) {
      visited[cur] = 1;
      out[cur] = step % period < dashLen ? 2 : 3;
      step++;

      const cx = cur % width;
      const cy = Math.floor(cur / width);
      let next = -1;
      for (let d = 0; d < 8; d++) {
        const nx = cx + dx[d];
        const ny = cy + dy[d];
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        const ni = ny * width + nx;
        if (mask[ni] === 2 && !visited[ni]) {
          if (next === -1) {
            next = ni;
          } else {
            queue.push(ni);
          }
        }
      }
      if (next !== -1) {
        cur = next;
      } else {
        cur = -1;
        while (queue.length > 0) {
          const candidate = queue.pop()!;
          if (!visited[candidate]) {
            cur = candidate;
            break;
          }
        }
      }
    }
  }

  return out;
}

/**
 * Computes a pixel-accurate biological mask on pre-analyzed slide pixels.
 */
export function computePixelMask(
  analysis: SlidePixelAnalysis,
  recipe: PixelMaskRecipe
): MaskComputationResult {
  let binary: Uint8Array;
  if (recipe.mode === 'boundary-ribbon') {
    binary = runBoundaryRibbon(analysis, recipe);
  } else if (recipe.mode === 'bounded-layer') {
    binary = runBoundedLayer(analysis, recipe);
  } else if (recipe.mode === 'stain-watershed') {
    binary = runStainWatershed(analysis, recipe);
  } else if (recipe.mode === 'polygon-tissue') {
    binary = runPolygonTissue(analysis, recipe);
  } else {
    binary = runCytologyStain(analysis, recipe);
  }

  // Enforce exact anatomical boundary polygon(s) if provided (never crosses Zaragoza dotted lines)
  if (recipe.mode !== 'polygon-tissue') {
    const clip = buildInclusionMask(recipe, analysis.width, analysis.height);
    if (clip) {
      for (let i = 0; i < binary.length; i++) {
        if (!clip[i]) binary[i] = 0;
      }
    }
  }

  // Subtract explicit excluded polygons (e.g. inner lumens, adjacent zones, vessels)
  if (recipe.excludePolygons && recipe.excludePolygons.length > 0) {
    for (const poly of recipe.excludePolygons) {
      if (poly.length < 3) continue;
      const excl = rasterizePolygon(poly, analysis.width, analysis.height);
      for (let i = 0; i < binary.length; i++) {
        if (excl[i]) binary[i] = 0;
      }
    }
  }

  if (
    (recipe.userIncludeSeeds && recipe.userIncludeSeeds.length > 0) ||
    (recipe.userExcludeSeeds && recipe.userExcludeSeeds.length > 0)
  ) {
    applyUserRefinementSeeds(analysis, binary, recipe.userIncludeSeeds, recipe.userExcludeSeeds);
  }

  const smoothPasses = recipe.smoothPasses ?? 1;
  if (smoothPasses > 0) {
    binary = smoothBinaryMask(binary, analysis.width, analysis.height, smoothPasses);
  }

  const minComp = recipe.minComponentPx ?? 14;
  if (minComp > 1 || recipe.maxComponentPx !== undefined) {
    binary = filterComponentsByArea(
      binary,
      analysis.width,
      analysis.height,
      minComp,
      recipe.maxComponentPx
    );
  }

  const { mask, pixelCount } = extractMaskOutline(binary, analysis.width, analysis.height);
  const coveragePct = Number(((pixelCount / (analysis.width * analysis.height)) * 100).toFixed(2));

  return {
    width: analysis.width,
    height: analysis.height,
    mask,
    pixelCount,
    coveragePct,
  };
}

export interface AdaptiveGridDimensions {
  cols: number;
  rows: number;
  majorStep: number;
  subStep: number;
  label: string;
}

export type MicroGridPreset = 'auto' | '32x20' | '64x40' | '96x60' | '128x80';

/**
 * Returns ultra-fine micro-grid resolution (adaptive by zoom or locked to a manual density preset):
 * - auto:
 *   - zoom < 1.4x (4x panoramic): 32×20
 *   - 1.4x <= zoom < 2.1x (10x intermediate): 64×40
 *   - 2.1x <= zoom < 2.8x (high detail): 96×60
 *   - zoom >= 2.8x (40x ultra-fine cytology): 128×80
 */
export function getAdaptiveGridDimensions(
  zoom: number,
  preset: MicroGridPreset = 'auto'
): AdaptiveGridDimensions {
  if (preset === '128x80') {
    return { cols: 128, rows: 80, majorStep: 8, subStep: 4, label: '128×80' };
  }
  if (preset === '96x60') {
    return { cols: 96, rows: 60, majorStep: 8, subStep: 4, label: '96×60' };
  }
  if (preset === '64x40') {
    return { cols: 64, rows: 40, majorStep: 8, subStep: 4, label: '64×40' };
  }
  if (preset === '32x20') {
    return { cols: 32, rows: 20, majorStep: 4, subStep: 2, label: '32×20' };
  }

  if (zoom >= 2.8) {
    return { cols: 128, rows: 80, majorStep: 8, subStep: 4, label: '128×80' };
  }
  if (zoom >= 2.1) {
    return { cols: 96, rows: 60, majorStep: 8, subStep: 4, label: '96×60' };
  }
  if (zoom >= 1.4) {
    return { cols: 64, rows: 40, majorStep: 8, subStep: 4, label: '64×40' };
  }
  return { cols: 32, rows: 20, majorStep: 4, subStep: 2, label: '32×20' };
}

/**
 * Converts a 0-based column index to Excel-style column letters (0 -> A, 25 -> Z, 26 -> AA, 63 -> BL, 127 -> DX).
 */
export function colIndexToLabel(idx: number): string {
  let n = Math.max(0, Math.floor(idx));
  let out = '';
  do {
    out = String.fromCharCode(65 + (n % 26)) + out;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return out;
}

/**
 * Converts Excel-style column letters (A..DX+) to a 0-based column index.
 */
export function colLabelToIndex(label: string): number {
  const clean = label.trim().toUpperCase();
  let result = 0;
  for (let i = 0; i < clean.length; i++) {
    const code = clean.charCodeAt(i) - 64;
    if (code < 1 || code > 26) return -1;
    result = result * 26 + code;
  }
  return result - 1;
}

/**
 * Converts a Set-of-Mark micro-grid cell label (e.g. "K7" in 32×20, "BL40" in 64×40, or "DX80" in 128×80)
 * to normalized image coordinates (0..100%).
 */
export function microGridCellToPercent(
  cell: string,
  cols = 32,
  rows = 20
): [number, number] | null {
  const match = /^([A-Za-z]{1,3})(\d{1,3})$/.exec(cell.trim());
  if (!match) return null;
  const colIdx = colLabelToIndex(match[1]);
  const rowIdx = Number(match[2]) - 1;
  if (colIdx < 0 || colIdx >= cols || rowIdx < 0 || rowIdx >= rows) return null;
  const x = ((colIdx + 0.5) / cols) * 100;
  const y = ((rowIdx + 0.5) / rows) * 100;
  return [Number(x.toFixed(2)), Number(y.toFixed(2))];
}

/**
 * Converts normalized [x%, y%] to a Set-of-Mark cell label (e.g., "L4", "AQ24", or "DX80").
 */
export function percentToMicroGridCell(
  xPct: number,
  yPct: number,
  cols = 32,
  rows = 20
): string {
  const colIdx = Math.max(0, Math.min(cols - 1, Math.floor((xPct / 100) * cols)));
  const rowIdx = Math.max(0, Math.min(rows - 1, Math.floor((yPct / 100) * rows)));
  return `${colIndexToLabel(colIdx)}${rowIdx + 1}`;
}

export interface MicroGridCellBounds {
  cellLabel: string;
  colIdx: number;
  rowIdx: number;
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
}

/**
 * Returns the exact bounding box (in 0..100% coordinates) of the micro-grid cell containing [xPct, yPct].
 */
export function getMicroGridCellBounds(
  xPct: number,
  yPct: number,
  cols: number,
  rows: number
): MicroGridCellBounds {
  const colIdx = Math.max(0, Math.min(cols - 1, Math.floor((xPct / 100) * cols)));
  const rowIdx = Math.max(0, Math.min(rows - 1, Math.floor((yPct / 100) * rows)));
  return {
    cellLabel: `${colIndexToLabel(colIdx)}${rowIdx + 1}`,
    colIdx,
    rowIdx,
    xPct: (colIdx / cols) * 100,
    yPct: (rowIdx / rows) * 100,
    wPct: 100 / cols,
    hPct: 100 / rows,
  };
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [6, 182, 212];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Marching Squares + Chaikin sub-pixel smoothing contour extractor (inspired by QuPath / HistomicsTK).
 * Converts a binary/labeled pixel mask into smooth closed vector contour loops in pixel coordinates
 * (handling outer perimeters and inner lumen holes) for crisp anti-aliased dashed Canvas borders up to 8x zoom.
 */
export function extractSmoothContourPaths(
  mask: Uint8Array,
  width: number,
  height: number,
  smoothIterations = 1
): Array<Array<[number, number]>> {
  const inside = (x: number, y: number): number => {
    if (x < 0 || y < 0 || x >= width || y >= height) return 0;
    return mask[y * width + x] > 0 ? 1 : 0;
  };

  const strideX = width * 2 + 4;
  const keyOf = (hx: number, hy: number) => hy * strideX + hx;
  const adjacency = new Map<number, number[]>();

  const addSegment = (x1: number, y1: number, x2: number, y2: number) => {
    const k1 = keyOf(x1, y1);
    const k2 = keyOf(x2, y2);
    const existing = adjacency.get(k1);
    if (existing) existing.push(k2);
    else adjacency.set(k1, [k2]);
  };

  for (let y = -1; y < height; y++) {
    for (let x = -1; x < width; x++) {
      const tl = inside(x, y);
      const tr = inside(x + 1, y);
      const br = inside(x + 1, y + 1);
      const bl = inside(x, y + 1);
      const code = (tl << 3) | (tr << 2) | (br << 1) | bl;
      if (code === 0 || code === 15) continue;

      const hx = (x + 1) * 2;
      const hy = (y + 1) * 2;
      const topX = hx + 1,
        topY = hy;
      const rightX = hx + 2,
        rightY = hy + 1;
      const bottomX = hx + 1,
        bottomY = hy + 2;
      const leftX = hx,
        leftY = hy + 1;

      switch (code) {
        case 1:
          addSegment(bottomX, bottomY, leftX, leftY);
          break;
        case 2:
          addSegment(rightX, rightY, bottomX, bottomY);
          break;
        case 3:
          addSegment(rightX, rightY, leftX, leftY);
          break;
        case 4:
          addSegment(topX, topY, rightX, rightY);
          break;
        case 5:
          addSegment(topX, topY, leftX, leftY);
          addSegment(bottomX, bottomY, rightX, rightY);
          break;
        case 6:
          addSegment(topX, topY, bottomX, bottomY);
          break;
        case 7:
          addSegment(topX, topY, leftX, leftY);
          break;
        case 8:
          addSegment(leftX, leftY, topX, topY);
          break;
        case 9:
          addSegment(bottomX, bottomY, topX, topY);
          break;
        case 10:
          addSegment(leftX, leftY, bottomX, bottomY);
          addSegment(rightX, rightY, topX, topY);
          break;
        case 11:
          addSegment(rightX, rightY, topX, topY);
          break;
        case 12:
          addSegment(leftX, leftY, rightX, rightY);
          break;
        case 13:
          addSegment(bottomX, bottomY, rightX, rightY);
          break;
        case 14:
          addSegment(leftX, leftY, bottomX, bottomY);
          break;
      }
    }
  }

  const loops: Array<Array<[number, number]>> = [];

  for (const [startKey] of adjacency) {
    while (true) {
      const startNext = adjacency.get(startKey);
      if (!startNext || startNext.length === 0) break;

      const rawLoop: Array<[number, number]> = [];
      let curr = startKey;
      let guard = 0;
      const maxSteps = width * height + 100;

      while (guard++ < maxSteps) {
        const nextList = adjacency.get(curr);
        if (!nextList || nextList.length === 0) break;
        const next = nextList.pop()!;
        const hy = Math.floor(curr / strideX);
        const hx = curr - hy * strideX;
        rawLoop.push([(hx - 2) * 0.5 + 0.5, (hy - 2) * 0.5 + 0.5]);
        curr = next;
        if (curr === startKey) break;
      }

      if (rawLoop.length < 4) continue;

      const simplified: Array<[number, number]> = [];
      const n = rawLoop.length;
      for (let i = 0; i < n; i++) {
        const prev = rawLoop[(i - 1 + n) % n];
        const pt = rawLoop[i];
        const nxt = rawLoop[(i + 1) % n];
        const cross = (pt[0] - prev[0]) * (nxt[1] - pt[1]) - (pt[1] - prev[1]) * (nxt[0] - pt[0]);
        if (Math.abs(cross) > 1e-4) {
          simplified.push(pt);
        }
      }

      let pts = simplified.length >= 3 ? simplified : rawLoop;

      for (let iter = 0; iter < smoothIterations; iter++) {
        const nextPts: Array<[number, number]> = [];
        const len = pts.length;
        for (let i = 0; i < len; i++) {
          const a = pts[i];
          const b = pts[(i + 1) % len];
          nextPts.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]]);
          nextPts.push([0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]);
        }
        pts = nextPts;
      }

      loops.push(pts);
    }
  }

  return loops;
}

