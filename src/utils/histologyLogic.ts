import type {
  ExtractedPlate,
  HitoHtmlAudit,
  HitoNumber,
  HistologyRegion,
  NormalizedBox,
  ObjectiveLevel,
} from '../types/histology';

const MIN_BOX_SIZE = 4;

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function clampBox(box: NormalizedBox): NormalizedBox {
  const x = clamp(Number.isFinite(box.x) ? box.x : 0, 0, 100 - MIN_BOX_SIZE);
  const y = clamp(Number.isFinite(box.y) ? box.y : 0, 0, 100 - MIN_BOX_SIZE);
  const maxW = 100 - x;
  const maxH = 100 - y;
  const width = clamp(Number.isFinite(box.width) ? box.width : MIN_BOX_SIZE, MIN_BOX_SIZE, maxW);
  const height = clamp(Number.isFinite(box.height) ? box.height : MIN_BOX_SIZE, MIN_BOX_SIZE, maxH);
  return {
    x: Number(x.toFixed(2)),
    y: Number(y.toFixed(2)),
    width: Number(width.toFixed(2)),
    height: Number(height.toFixed(2)),
  };
}

export function updateBoxGuideLine(
  box: NormalizedBox,
  edge: 'left' | 'right' | 'top' | 'bottom',
  valuePercent: number
): NormalizedBox {
  const safe = clampBox(box);
  const right = safe.x + safe.width;
  const bottom = safe.y + safe.height;

  if (edge === 'left') {
    const newLeft = clamp(valuePercent, 0, right - MIN_BOX_SIZE);
    return clampBox({ x: newLeft, y: safe.y, width: right - newLeft, height: safe.height });
  }
  if (edge === 'right') {
    const newRight = clamp(valuePercent, safe.x + MIN_BOX_SIZE, 100);
    return clampBox({ x: safe.x, y: safe.y, width: newRight - safe.x, height: safe.height });
  }
  if (edge === 'top') {
    const newTop = clamp(valuePercent, 0, bottom - MIN_BOX_SIZE);
    return clampBox({ x: safe.x, y: newTop, width: safe.width, height: bottom - newTop });
  }
  const newBottom = clamp(valuePercent, safe.y + MIN_BOX_SIZE, 100);
  return clampBox({ x: safe.x, y: safe.y, width: safe.width, height: newBottom - safe.y });
}

export function boxToPixelRect(
  box: NormalizedBox,
  imgWidth: number,
  imgHeight: number
): { sx: number; sy: number; sw: number; sh: number } {
  const safe = clampBox(box);
  const sx = Math.round((safe.x / 100) * imgWidth);
  const sy = Math.round((safe.y / 100) * imgHeight);
  const sw = Math.max(1, Math.round((safe.width / 100) * imgWidth));
  const sh = Math.max(1, Math.round((safe.height / 100) * imgHeight));
  return {
    sx: clamp(sx, 0, Math.max(0, imgWidth - 1)),
    sy: clamp(sy, 0, Math.max(0, imgHeight - 1)),
    sw: clamp(sw, 1, Math.max(1, imgWidth - sx)),
    sh: clamp(sh, 1, Math.max(1, imgHeight - sy)),
  };
}

export interface ObjectiveConfig {
  level: ObjectiveLevel;
  label: string;
  totalMagnification: string;
  zoom: number;
  scaleBarMicrons: number;
  fieldDescription: string;
}

const OBJECTIVE_MAP: Record<ObjectiveLevel, ObjectiveConfig> = {
  '4x': {
    level: '4x',
    label: 'Panorámico',
    totalMagnification: '40x',
    zoom: 1,
    scaleBarMicrons: 500,
    fieldDescription: 'Arquitectura general del órgano y capas macroscópicas',
  },
  '10x': {
    level: '10x',
    label: 'Campo medio',
    totalMagnification: '100x',
    zoom: 2.15,
    scaleBarMicrons: 200,
    fieldDescription: 'Unidades funcionales, glándulas, túbulos y haces tisulares',
  },
  '40x': {
    level: '40x',
    label: 'Detalle celular',
    totalMagnification: '400x',
    zoom: 3.6,
    scaleBarMicrons: 50,
    fieldDescription: 'Epitelios, núcleos, cilios, membrana basal y resaltado por capas',
  },
};

export function getObjectiveConfig(level: ObjectiveLevel): ObjectiveConfig {
  return OBJECTIVE_MAP[level];
}

const OBJECTIVE_RANK: Record<ObjectiveLevel, number> = {
  '4x': 1,
  '10x': 2,
  '40x': 3,
};

export function isRegionVisibleAtObjective(
  regionMinObjective: ObjectiveLevel,
  currentObjective: ObjectiveLevel
): boolean {
  return OBJECTIVE_RANK[currentObjective] >= OBJECTIVE_RANK[regionMinObjective];
}

export function clampPanOffset(panPercent: number, zoom: number): number {
  if (zoom <= 1) return 0;
  const maxShift = ((zoom - 1) / (2 * zoom)) * 100;
  return Number(clamp(panPercent, -maxShift, maxShift).toFixed(2));
}

/**
 * Returns regions visible at the active objective and currently inside the optical viewport
 * as the user pans around the slide.
 */
export function getRegionsInViewport(
  regions: HistologyRegion[],
  currentObjective: ObjectiveLevel,
  panXPercent: number,
  panYPercent: number,
  zoom: number
): HistologyRegion[] {
  const halfSpan = 50 / Math.max(1, zoom);
  const viewCenterX = 50 - panXPercent;
  const viewCenterY = 50 - panYPercent;
  const minX = viewCenterX - halfSpan;
  const maxX = viewCenterX + halfSpan;
  const minY = viewCenterY - halfSpan;
  const maxY = viewCenterY + halfSpan;

  return regions.filter((region) => {
    if (!isRegionVisibleAtObjective(region.minObjective, currentObjective)) {
      return false;
    }
    const [ax, ay] = region.anchor;
    return ax >= minX - 4 && ax <= maxX + 4 && ay >= minY - 4 && ay <= maxY + 4;
  });
}

/**
 * Projects a slide coordinate (0..100%) to the unscaled viewport overlay (0..100%)
 * matching CSS `transform: scale(zoom) translate(panX%, panY%)` with `transform-origin: 50% 50%`.
 */
export function projectSlidePointToViewport(
  ax: number,
  ay: number,
  panX: number,
  panY: number,
  zoom: number
): { x: number; y: number; inBounds: boolean } {
  const x = Number((50 + (ax + panX - 50) * zoom).toFixed(2));
  const y = Number((50 + (ay + panY - 50) * zoom).toFixed(2));
  const inBounds = x >= 4 && x <= 96 && y >= 5 && y <= 92;
  return { x, y, inBounds };
}

/**
 * Converts one or more closed polygon rings (in 0..100 SVG viewBox coordinates)
 * into a single SVG path string compatible with fillRule="evenodd" (for tubular rings).
 */
export function ringsToSvgPath(rings: [number, number][][]): string {
  return rings
    .filter((ring) => ring.length >= 3)
    .map((ring) => {
      const commands = ring.map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
      return `${commands.join(' ')} Z`;
    })
    .join(' ');
}

export function createEllipseRing(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  segments = 24
): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i < segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    pts.push([
      Number((cx + Math.cos(theta) * rx).toFixed(2)),
      Number((cy + Math.sin(theta) * ry).toFixed(2)),
    ]);
  }
  return pts;
}

export function detectHitoFromText(input: string): HitoNumber | null {
  const normalized = input.toLowerCase();
  const explicitMatch = /hito[\s_\-:]*(2|3|4|5|dos|tres|cuatro|cinco)\b/.exec(normalized);
  if (explicitMatch) {
    const token = explicitMatch[1];
    if (token === '2' || token === 'dos') return 2;
    if (token === '3' || token === 'tres') return 3;
    if (token === '4' || token === 'cuatro') return 4;
    if (token === '5' || token === 'cinco') return 5;
  }
  if (/epitelio|epitelial|gl[aá]ndul/.test(normalized)) return 2;
  if (/conectivo|cart[ií]lago|hueso|[oó]seo|sangre/.test(normalized)) return 3;
  if (/muscular|nervioso|tr[aá]quea|respiratorio|cardiovascular/.test(normalized)) return 4;
  if (/digestivo|intestino|ri[ñn][oó]n|renal|urinario|endocrino/.test(normalized)) return 5;
  return null;
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseHitoHtmlLocally(
  filename: string,
  html: string,
  options?: { driveFileId?: string; driveWebViewLink?: string; folderPath?: string; lastModified?: string }
): HitoHtmlAudit {
  const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  const headingMatches = [...html.matchAll(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi)]
    .map((m) => stripTags(m[1]))
    .filter((t) => t.length > 1);

  const imgMatches = [...html.matchAll(/<img[^>]*src=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]);
  const placeholderMatches = [
    ...html.matchAll(/(?:pendiente|faltante|agregar imagen|insertar figura|sin imagen|TODO)[^<\n]{0,80}/gi),
  ].map((m) => stripTags(m[0]));

  const plainText = stripTags(html);
  const words = plainText ? plainText.split(/\s+/).length : 0;

  const detectedHito =
    detectHitoFromText(filename) ??
    detectHitoFromText(options?.folderPath ?? '') ??
    detectHitoFromText(titleMatch?.[1] ?? '') ??
    detectHitoFromText(headingMatches.join(' ')) ??
    2;

  const histologyTerms = [
    'Epitelio cúbico simple',
    'Epitelio plano simple',
    'Epitelio cilíndrico simple',
    'Epitelio pseudoestratificado ciliado',
    'Epitelio estratificado',
    'Células caliciformes',
    'Membrana basal',
    'Tejido conectivo laxo',
    'Cartílago hialino',
    'Condrocitos',
    'Tejido óseo',
    'Músculo estriado',
    'Tráquea',
    'Vellosidades intestinales',
    'Criptas de Lieberkühn',
    'Túbulos renales',
    'Glomérulo',
  ];

  const lowerPlain = plainText.toLowerCase();
  const topics = histologyTerms.filter((term) => lowerPlain.includes(term.toLowerCase()));
  const finalTopics = topics.length > 0 ? topics : headingMatches.slice(0, 6);

  const missingSlots =
    placeholderMatches.length > 0
      ? placeholderMatches.slice(0, 5)
      : imgMatches.length < 3
        ? [`Faltan microfotografías de respaldo (${imgMatches.length} detectadas en el HTML)`]
        : [];

  return {
    id: options?.driveFileId || `html-${filename.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`,
    filename,
    driveFileId: options?.driveFileId,
    driveWebViewLink: options?.driveWebViewLink,
    folderPath: options?.folderPath || 'Atlas de Histología',
    hito: detectedHito,
    title: stripTags(titleMatch?.[1] || headingMatches[0] || filename.replace(/\.html?$/i, '')),
    headings: headingMatches.slice(0, 10),
    existingImages: imgMatches,
    missingSlots,
    topics: finalTopics,
    wordCount: words,
    lastModified: options?.lastModified || new Date().toISOString().slice(0, 10),
  };
}

export function generatePlateHtmlSnippet(plates: ExtractedPlate[], hito: HitoNumber): string {
  const escaped = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const cards = plates
    .map(
      (p) => `  <article class="atlas-plate" data-hito="${p.hito}" data-stain="${escaped(p.stain)}">
    <figure>
      <img src="${escaped(p.label.replace(/\s+/g, '_').toLowerCase())}.png" alt="${escaped(p.title)}" width="${p.pixelWidth}" height="${p.pixelHeight}" />
      <figcaption>
        <strong>${escaped(p.label)} — ${escaped(p.title)}</strong> (${escaped(p.stain)} · ${escaped(p.magnification)})
        <p>${escaped(p.description)}</p>
      </figcaption>
    </figure>
  </article>`
    )
    .join('\n');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Atlas de Histología — Hito ${hito} (Figuras Extraídas)</title>
</head>
<body>
  <main>
    <h1>Atlas de Histología — Hito ${hito}</h1>
${cards}
  </main>
</body>
</html>`;
}

/**
 * Resolves root-relative public asset paths ("/slides/...") against Vite's configured base path
 * so static builds work both on root hosts (Cloudflare Pages, Vercel) and subpaths (GitHub Pages).
 */
export function resolveAssetUrl(url: string): string {
  if (!url || !url.startsWith('/')) return url;
  const metaEnv = (import.meta as unknown as { env?: { BASE_URL?: string } }).env;
  const base = metaEnv?.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${url.slice(1)}`;
}

