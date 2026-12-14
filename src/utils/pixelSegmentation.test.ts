import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeSlidePixels,
  applyDashedOutline,
  colIndexToLabel,
  colLabelToIndex,
  computePixelMask,
  extractMaskOutline,
  extractSmoothContourPaths,
  getAdaptiveGridDimensions,
  microGridCellToPercent,
  percentToMicroGridCell,
  rgbToHed,
} from './pixelSegmentation';

function makeSyntheticArterySlide(width = 120, height = 80) {
  const rgba = new Uint8ClampedArray(width * height * 4);

  for (let y = 0; y < height; y++) {
    // Wavy curved endothelial boundary: y = 26 + 4 * sin(x / 10)
    for (let x = 0; x < width; x++) {
      const boundaryY = 26 + Math.sin(x / 10) * 4;
      const idx = (y * width + x) * 4;
      let r = 248;
      let g = 247;
      let b = 249;

      if (y < boundaryY) {
        // Pure white vascular lumen
        r = 248;
        g = 247;
        b = 249;
      } else if (y < boundaryY + 4) {
        // Thin purple/pink endothelium monolayer
        r = 120;
        g = 72;
        b = 152;
      } else if (y < boundaryY + 10) {
        // Vivid wavy magenta internal elastic lamina
        r = 215;
        g = 62;
        b = 138;
      } else {
        // Pink smooth muscle tunica media with periodic purple nuclei
        const isNucleus = (x % 18 >= 6 && x % 18 <= 9) && (y % 14 >= 5 && y % 14 <= 7);
        if (isNucleus) {
          r = 92;
          g = 52;
          b = 142;
        } else {
          r = 228;
          g = 146;
          b = 184;
        }
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = 255;
    }
  }

  return rgba;
}

function makeSyntheticHeartWallSlide(width = 140, height = 100) {
  const rgba = new Uint8ClampedArray(width * height * 4);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Curved ventricular lumen -> thin endocardium -> wide pale subendocardium + Purkinje -> dense pink myocardium
      const endoEdge = 20 + Math.sin(x / 14) * 3;
      const subendoBottom = endoEdge + 22 + Math.cos(x / 18) * 3;
      const idx = (y * width + x) * 4;
      let r = 250;
      let g = 249;
      let b = 251;

      if (y < endoEdge) {
        // Pure white ventricular lumen
        r = 250;
        g = 249;
        b = 251;
      } else if (y < endoEdge + 4) {
        // Thin purple-pink endocardium
        r = 148;
        g = 96;
        b = 166;
      } else if (y < subendoBottom) {
        // Pale subendocardium & Purkinje cells with embedded round purple nuclei
        const isPurkinjeNucleus = x % 22 >= 9 && x % 22 <= 12 && Math.abs(y - (endoEdge + 13)) <= 2;
        if (isPurkinjeNucleus) {
          r = 105;
          g = 64;
          b = 152;
        } else {
          r = 242;
          g = 214;
          b = 228;
        }
      } else {
        // Dense compact eosinophilic myocardium
        r = 214;
        g = 112;
        b = 162;
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = 255;
    }
  }

  return rgba;
}

test('rgbToHed cleanly separates white lumen, hematoxylin purple nuclei, and eosin pink tissue', () => {
  const lumen = rgbToHed(248, 247, 249);
  const nucleus = rgbToHed(92, 52, 142);
  const eosin = rgbToHed(228, 146, 184);

  assert.ok(lumen.l > 0.95, 'white lumen should have high luminance');
  assert.ok(lumen.h < 0.05 && lumen.e < 0.05, 'white lumen should have near-zero stain density');

  assert.ok(nucleus.h > 0.45, 'purple nucleus should have strong hematoxylin density');
  assert.ok(nucleus.h > nucleus.e * 1.5, 'hematoxylin should dominate eosin in purple nuclei');

  assert.ok(eosin.e > 0.14, 'pink cytoplasm should have strong eosin density');
  assert.ok(eosin.e > eosin.h * 3, 'eosin should dominate hematoxylin in pink cytoplasm');
});

test('boundary-ribbon hugs wavy vascular endothelium with zero lumen spillover', () => {
  const width = 120;
  const height = 80;
  const rgba = makeSyntheticArterySlide(width, height);
  const analysis = analyzeSlidePixels(rgba, width, height);

  const result = computePixelMask(analysis, {
    mode: 'boundary-ribbon',
    lumenSeeds: [[50, 10]],
    seedTarget: 'white-lumen',
    lumenMinLum: 0.9,
    minDistPx: 1,
    maxDistPx: 4,
    stainFilter: 'any-tissue',
    smoothPasses: 0,
    minComponentPx: 10,
  });

  assert.ok(result.pixelCount > 300, 'should segment the wavy endothelial ribbon');

  for (let x = 5; x < width - 5; x++) {
    const safeLumenY = Math.floor(26 + Math.sin(x / 10) * 4) - 2;
    assert.equal(
      result.mask[safeLumenY * width + x],
      0,
      `no endothelial mask pixel should leak into lumen at x=${x}`
    );
    const endoY = Math.ceil(26 + Math.sin(x / 10) * 4) + 1;
    assert.ok(
      result.mask[endoY * width + x] > 0,
      `endothelial mask should hug wave contour at x=${x}, y=${endoY}`
    );
  }
});

test('bounded-layer covers the entire pale subendocardium and stops cleanly at dense myocardium', () => {
  const width = 140;
  const height = 100;
  const rgba = makeSyntheticHeartWallSlide(width, height);
  const analysis = analyzeSlidePixels(rgba, width, height);

  const result = computePixelMask(analysis, {
    mode: 'bounded-layer',
    lumenSeeds: [[50, 8]],
    seedTarget: 'white-lumen',
    lumenMinLum: 0.9,
    minDistPx: 5,
    maxDistPx: 38,
    barrierMinE: 0.16,
    barrierMaxL: 0.72,
    stainFilter: 'any',
    smoothPasses: 1,
    minComponentPx: 20,
  });

  assert.ok(result.pixelCount > 1800, 'should cover the full subendocardial band across the entire width');

  for (let x = 8; x < width - 8; x += 6) {
    const endoEdge = 20 + Math.sin(x / 14) * 3;
    const subendoBottom = endoEdge + 22 + Math.cos(x / 18) * 3;
    const midSubendoY = Math.round(endoEdge + 13);
    const deepMyoY = Math.min(height - 3, Math.round(subendoBottom + 8));

    assert.equal(result.mask[5 * width + x], 0, `zero lumen spillover at x=${x}`);
    assert.ok(
      result.mask[midSubendoY * width + x] > 0,
      `full subendocardium must be shaded at x=${x}, y=${midSubendoY}`
    );
    assert.equal(
      result.mask[deepMyoY * width + x],
      0,
      `must stop cleanly before compact myocardium at x=${x}, y=${deepMyoY}`
    );
  }
});

test('stain-watershed segments pink tunica media without spilling into white lumen', () => {
  const width = 120;
  const height = 80;
  const rgba = makeSyntheticArterySlide(width, height);
  const analysis = analyzeSlidePixels(rgba, width, height);

  const result = computePixelMask(analysis, {
    mode: 'stain-watershed',
    positiveSeeds: [[50, 80]],
    stainTolerance: 0.25,
    edgeBarrier: 0.45,
    excludeLumen: true,
    stainFilter: 'eosin-pink',
    smoothPasses: 1,
    minComponentPx: 20,
  });

  assert.ok(result.pixelCount > 1000, 'should cover smooth muscle tunica media');
  assert.equal(result.mask[5 * width + 60], 0, 'must not enter white lumen');
});

test('cytology-stain isolates basophilic purple nuclei in high-mag tissue', () => {
  const width = 120;
  const height = 80;
  const rgba = makeSyntheticArterySlide(width, height);
  const analysis = analyzeSlidePixels(rgba, width, height);

  const result = computePixelMask(analysis, {
    mode: 'cytology-stain',
    roi: { x: 0, y: 50, w: 100, h: 50 },
    stainFilter: 'hematoxylin',
    minH: 0.35,
    smoothPasses: 0,
    minComponentPx: 4,
  });

  assert.ok(result.pixelCount > 30, 'should detect embedded purple nuclei');
  assert.ok(result.coveragePct < 15, 'should not over-segment surrounding pink cytoplasm');
});

test('polygon-tissue strictly follows diagonal clipPolygon, skips white lumen, and honors excludePolygons', () => {
  const width = 120;
  const height = 80;
  const rgba = makeSyntheticArterySlide(width, height);
  const analysis = analyzeSlidePixels(rgba, width, height);

  const result = computePixelMask(analysis, {
    mode: 'polygon-tissue',
    clipPolygon: [
      [10, 40],
      [90, 40],
      [90, 90],
      [10, 90],
    ],
    excludePolygons: [
      [
        [40, 55],
        [60, 55],
        [60, 75],
        [40, 75],
      ],
    ],
    stainFilter: 'any-tissue',
    lumenMinLum: 0.9,
    smoothPasses: 0,
    minComponentPx: 10,
  });

  assert.ok(result.pixelCount > 800, 'should shade pink tissue inside clipPolygon');
  // Outside clipPolygon on left (x=3%, y=70%)
  assert.equal(result.mask[Math.floor(0.7 * height) * width + Math.floor(0.03 * width)], 0);
  // Inside excludePolygon center (x=50%, y=65%)
  assert.equal(result.mask[Math.floor(0.65 * height) * width + Math.floor(0.5 * width)], 0);
  // White lumen top (x=50%, y=10%)
  assert.equal(result.mask[Math.floor(0.1 * height) * width + Math.floor(0.5 * width)], 0);
});

test('polygon-tissue trims exterior white slide lumen along wavy cellular edge while preserving tiny internal vacuoles', () => {
  const width = 120;
  const height = 80;
  const rgba = makeSyntheticArterySlide(width, height);
  // Inject a tiny 2x2 white vacuole deep inside the pink tunica media (x=60..61, y=58..59)
  for (let y = 58; y <= 59; y++) {
    for (let x = 60; x <= 61; x++) {
      const idx = (y * width + x) * 4;
      rgba[idx] = 250;
      rgba[idx + 1] = 250;
      rgba[idx + 2] = 250;
    }
  }
  const analysis = analyzeSlidePixels(rgba, width, height);

  // Coarse polygon that intentionally overlaps both white lumen (y=10..26) and stained tissue (y=26..70)
  const result = computePixelMask(analysis, {
    mode: 'polygon-tissue',
    clipPolygon: [
      [15, 10],
      [85, 10],
      [85, 85],
      [15, 85],
    ],
    preserveInterior: false,
    lumenMinLum: 0.91,
    smoothPasses: 0,
    minComponentPx: 10,
  });

  // Exterior white lumen inside the coarse polygon must be completely trimmed away (0)
  assert.equal(result.mask[14 * width + 60], 0, 'exterior white lumen must be trimmed away');
  // Stained tissue right below the wavy edge must be shaded (>0)
  assert.ok(result.mask[42 * width + 60] > 0, 'stained tissue must be highlighted');
  // Tiny 2x2 enclosed vacuole inside stained tissue must stay filled (>0)
  assert.ok(result.mask[58 * width + 60] > 0, 'tiny enclosed tissue vacuole stays smoothly filled');
});

test('extractMaskOutline marks perimeter pixels as 2 and interior pixels as 1', () => {
  const bin = new Uint8Array(25);
  for (let y = 1; y <= 3; y++) {
    for (let x = 1; x <= 3; x++) {
      bin[y * 5 + x] = 1;
    }
  }
  const { mask, pixelCount } = extractMaskOutline(bin, 5, 5);
  assert.equal(pixelCount, 9);
  assert.equal(mask[2 * 5 + 2], 1, 'center pixel should be interior fill (1)');
  assert.equal(mask[1 * 5 + 2], 2, 'edge pixel should be outline (2)');
  assert.equal(mask[0], 0, 'outside pixel should remain 0');
});

test('polygon-tissue supports includePolygons union and preserveInterior over pale/white areas', () => {
  const width = 120;
  const height = 80;
  const rgba = makeSyntheticArterySlide(width, height);
  const analysis = analyzeSlidePixels(rgba, width, height);

  const result = computePixelMask(analysis, {
    mode: 'polygon-tissue',
    preserveInterior: true,
    includePolygons: [
      [[10, 5], [25, 5], [25, 20], [10, 20]], // white lumen zone
      [[70, 60], [85, 60], [85, 75], [70, 75]], // pink muscle zone
    ],
    stainFilter: 'any-tissue',
    smoothPasses: 0,
    minComponentPx: 10,
  });

  // Both disjoint boxes must be shaded, including the white lumen box when preserveInterior is true
  assert.ok(result.mask[Math.floor(0.12 * height) * width + Math.floor(0.17 * width)] > 0);
  assert.ok(result.mask[Math.floor(0.67 * height) * width + Math.floor(0.77 * width)] > 0);
  // Gap between boxes must stay empty
  assert.equal(result.mask[Math.floor(0.45 * height) * width + Math.floor(0.45 * width)], 0);
});

test('applyDashedOutline alternates dash (2) and gap (3) along perimeter pixels without altering interior (1)', () => {
  const w = 30;
  const h = 30;
  const bin = new Uint8Array(w * h);
  for (let y = 4; y <= 25; y++) {
    for (let x = 4; x <= 25; x++) {
      bin[y * w + x] = 1;
    }
  }
  const { mask } = extractMaskOutline(bin, w, h);
  const dashed = applyDashedOutline(mask, w, h, 5, 3);

  let dashes = 0;
  let gaps = 0;
  let interiors = 0;
  for (let i = 0; i < dashed.length; i++) {
    if (dashed[i] === 2) dashes++;
    else if (dashed[i] === 3) gaps++;
    else if (dashed[i] === 1) interiors++;
  }
  assert.ok(dashes > 20, 'should produce visible dash segments');
  assert.ok(gaps > 10, 'should produce visible gap segments');
  assert.equal(interiors, 20 * 20, 'interior fill count must remain untouched');
});

test('zoom-adaptive ultra-fine micro-grid scales 32x20 -> 64x40 -> 96x60 -> 128x80 and round-trips Excel-style cells', () => {
  assert.equal(getAdaptiveGridDimensions(1.0).label, '32×20');
  assert.equal(getAdaptiveGridDimensions(1.6).label, '64×40');
  assert.equal(getAdaptiveGridDimensions(2.3).label, '96×60');
  assert.equal(getAdaptiveGridDimensions(3.0).label, '128×80');

  // Manual preset overrides work at any zoom level
  assert.equal(getAdaptiveGridDimensions(1.0, '128x80').label, '128×80');
  assert.equal(getAdaptiveGridDimensions(1.0, '96x60').label, '96×60');
  assert.equal(getAdaptiveGridDimensions(3.2, '64x40').label, '64×40');

  assert.equal(colIndexToLabel(0), 'A');
  assert.equal(colIndexToLabel(25), 'Z');
  assert.equal(colIndexToLabel(26), 'AA');
  assert.equal(colIndexToLabel(63), 'BL');
  assert.equal(colIndexToLabel(127), 'DX');
  assert.equal(colLabelToIndex('BL'), 63);
  assert.equal(colLabelToIndex('DX'), 127);

  const pt32 = microGridCellToPercent('L8', 32, 20);
  assert.ok(pt32 !== null);
  assert.equal(percentToMicroGridCell(pt32[0], pt32[1], 32, 20), 'L8');

  const pt64 = microGridCellToPercent('BL40', 64, 40);
  assert.ok(pt64 !== null);
  assert.equal(percentToMicroGridCell(pt64[0], pt64[1], 64, 40), 'BL40');

  const pt128 = microGridCellToPercent('DX80', 128, 80);
  assert.ok(pt128 !== null);
  assert.equal(percentToMicroGridCell(pt128[0], pt128[1], 128, 80), 'DX80');

  const ptMid = microGridCellToPercent('CB42', 128, 80);
  assert.ok(ptMid !== null);
  assert.equal(percentToMicroGridCell(ptMid[0], ptMid[1], 128, 80), 'CB42');

  assert.equal(microGridCellToPercent('DY80', 128, 80), null);
  assert.equal(microGridCellToPercent('A81', 128, 80), null);
});

test('extractSmoothContourPaths traces both outer tissue perimeter and inner lumen hole cleanly with Chaikin smoothing', () => {
  const w = 40;
  const h = 40;
  const ring = new Uint8Array(w * h);
  for (let y = 6; y <= 33; y++) {
    for (let x = 6; x <= 33; x++) {
      const inHole = x >= 15 && x <= 24 && y >= 15 && y <= 24;
      if (!inHole) ring[y * w + x] = 1;
    }
  }

  const loops = extractSmoothContourPaths(ring, w, h, 1);
  assert.equal(loops.length, 2, 'Ring with inner lumen hole must produce exactly 2 closed contour loops');
  for (const loop of loops) {
    assert.ok(loop.length >= 8, 'Smoothed loop must contain sufficient vertices');
    for (const [px, py] of loop) {
      assert.ok(px >= 0 && px <= w && py >= 0 && py <= h, 'All contour vertices must stay within image bounds');
    }
  }
});

test('adaptive condenser glass trims dim blue-gray unstained glass without losing purple/pink epithelium', () => {
  const w = 120;
  const h = 80;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      // Top half: dim blue-gray microscope condenser background (l ~ 0.72, flat, unstained)
      // Bottom half: stained eosinophilic/basophilic tissue
      if (y < 36) {
        rgba[idx] = 176;
        rgba[idx + 1] = 184;
        rgba[idx + 2] = 196;
      } else if (y < 46) {
        rgba[idx] = 128;
        rgba[idx + 1] = 74;
        rgba[idx + 2] = 152;
      } else {
        rgba[idx] = 224;
        rgba[idx + 1] = 138;
        rgba[idx + 2] = 178;
      }
      rgba[idx + 3] = 255;
    }
  }

  const analysis = analyzeSlidePixels(rgba, w, h);
  assert.ok(analysis.bgGlass, 'analysis should compute bgGlass map');
  assert.equal(analysis.bgGlass![10 * w + 60], 1, 'dim unstained condenser glass must be flagged in bgGlass');
  assert.equal(analysis.bgGlass![41 * w + 60], 0, 'purple epithelium must not be flagged as condenser glass');

  const res = computePixelMask(analysis, {
    mode: 'polygon-tissue',
    clipPolygon: [[10, 8], [90, 8], [90, 90], [10, 90]],
    preserveInterior: false,
    stainFilter: 'any-tissue',
    lumenMinLum: 0.90,
    smoothPasses: 0,
    minComponentPx: 20,
  });

  assert.equal(res.mask[10 * w + 60], 0, 'adaptive glass trim must remove dim blue-gray condenser background');
  assert.ok(res.mask[41 * w + 60] > 0, 'stained epithelium must remain highlighted');
  assert.ok(res.mask[60 * w + 60] > 0, 'stained stroma/muscle must remain highlighted');
});


