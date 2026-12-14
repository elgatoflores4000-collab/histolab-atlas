import test from 'node:test';
import assert from 'node:assert/strict';
import {
  boxToPixelRect,
  clampBox,
  clampPanOffset,
  createEllipseRing,
  detectHitoFromText,
  generatePlateHtmlSnippet,
  getObjectiveConfig,
  getRegionsInViewport,
  isRegionVisibleAtObjective,
  parseHitoHtmlLocally,
  projectSlidePointToViewport,
  resolveAssetUrl,
  ringsToSvgPath,
  updateBoxGuideLine,
} from './histologyLogic';
import type { HistologyRegion } from '../types/histology';

test('clampBox enforces minimum 4% dimensions and stays within 0-100%', () => {
  const out = clampBox({ x: -10, y: 98, width: 2, height: 50 });
  assert.equal(out.x, 0);
  assert.equal(out.y, 96);
  assert.equal(out.width, 4);
  assert.equal(out.height, 4);
});

test('updateBoxGuideLine adjusts vertical and horizontal lines independently', () => {
  const base = { x: 10, y: 20, width: 40, height: 30 };
  const movedLeft = updateBoxGuideLine(base, 'left', 15);
  assert.equal(movedLeft.x, 15);
  assert.equal(movedLeft.width, 35);
  assert.equal(movedLeft.y, 20);

  const movedBottom = updateBoxGuideLine(base, 'bottom', 65);
  assert.equal(movedBottom.y, 20);
  assert.equal(movedBottom.height, 45);
});

test('boxToPixelRect maps normalized percentages to exact integer pixels', () => {
  const rect = boxToPixelRect({ x: 10, y: 25, width: 50, height: 50 }, 1000, 800);
  assert.deepEqual(rect, { sx: 100, sy: 200, sw: 500, sh: 400 });
});

test('objective configs and progressive visibility work across 4x, 10x, 40x', () => {
  assert.equal(getObjectiveConfig('4x').scaleBarMicrons, 500);
  assert.equal(getObjectiveConfig('10x').scaleBarMicrons, 200);
  assert.equal(getObjectiveConfig('40x').scaleBarMicrons, 50);

  assert.equal(isRegionVisibleAtObjective('4x', '4x'), true);
  assert.equal(isRegionVisibleAtObjective('40x', '4x'), false);
  assert.equal(isRegionVisibleAtObjective('10x', '40x'), true);
});

test('getRegionsInViewport filters regions based on pan offset and objective zoom', () => {
  const regions: HistologyRegion[] = [
    {
      id: 'center',
      name: 'Epitelio cúbico simple',
      category: 'Epitelio',
      minObjective: '40x',
      description: 'Células cúbicas con núcleo central redondo',
      keyFeature: 'Núcleo esférico central',
      color: '#06B6D4',
      anchor: [50, 50],
      rings: [createEllipseRing(50, 50, 10, 10, 8)],
    },
    {
      id: 'corner',
      name: 'Estroma periférico',
      category: 'Conectivo',
      minObjective: '4x',
      description: 'Borde lateral',
      keyFeature: 'Fibras colágenas',
      color: '#F59E0B',
      anchor: [8, 8],
      rings: [createEllipseRing(8, 8, 5, 5, 8)],
    },
  ];

  const at4x = getRegionsInViewport(regions, '4x', 0, 0, 1);
  assert.equal(at4x.length, 1);
  assert.equal(at4x[0].id, 'corner');

  const at40xCenter = getRegionsInViewport(regions, '40x', 0, 0, 3.6);
  assert.equal(at40xCenter.length, 1);
  assert.equal(at40xCenter[0].id, 'center');
});

test('clampPanOffset keeps optical stage bounded at 4x and 40x', () => {
  assert.equal(clampPanOffset(30, 1), 0);
  const clamped = clampPanOffset(90, 4);
  assert.equal(clamped, 37.5);
});

test('ringsToSvgPath creates multi-ring evenodd path string', () => {
  const path = ringsToSvgPath([
    [[0, 0], [10, 0], [10, 10]],
    [[2, 2], [4, 2], [4, 4]],
  ]);
  assert.ok(path.startsWith('M 0.00 0.00 L 10.00 0.00 L 10.00 10.00 Z M 2.00 2.00'));
});

test('detectHitoFromText and parseHitoHtmlLocally extract Hito 2-5 metadata cleanly', () => {
  assert.equal(detectHitoFromText('Hito_2_Epitelios.html'), 2);
  assert.equal(detectHitoFromText('atlas/hito cinco renal.html'), 5);

  const sampleHtml = `<!doctype html><html><head><title>Hito 2 - Tejido Epitelial</title></head>
  <body>
    <h1>Epitelio cúbico simple</h1>
    <h2>Membrana basal</h2>
    <p>Se observa epitelio cúbico simple sobre membrana basal. Pendiente: agregar imagen 40x de túbulo renal.</p>
    <img src="renal_4x.jpg" alt="Renal 4x" />
  </body></html>`;

  const audit = parseHitoHtmlLocally('hito2_epitelios.html', sampleHtml);
  assert.equal(audit.hito, 2);
  assert.equal(audit.title, 'Hito 2 - Tejido Epitelial');
  assert.deepEqual(audit.existingImages, ['renal_4x.jpg']);
  assert.ok(audit.topics.includes('Epitelio cúbico simple'));
  assert.ok(audit.missingSlots.length >= 1);
});

test('generatePlateHtmlSnippet builds valid escaped HTML atlas document', () => {
  const html = generatePlateHtmlSnippet(
    [
      {
        id: 'p1',
        label: 'Fig. 1A',
        title: 'Epitelio cúbico simple <renal>',
        description: 'Núcleos redondos centrales.',
        stain: 'H&E',
        magnification: '40x',
        tissueType: 'Epitelio',
        hito: 2,
        sourceBook: 'Ross',
        pageNumber: 1,
        croppedDataUrl: 'data:image/png;base64,abc',
        pixelWidth: 800,
        pixelHeight: 600,
        box: { x: 10, y: 10, width: 80, height: 40 },
        syncedToDrive: false,
        createdAt: '2026-12-13',
      },
    ],
    2
  );
  assert.ok(html.includes('&lt;renal&gt;'));
  assert.ok(html.includes('Hito 2'));
});

test('projectSlidePointToViewport accurately maps slide coordinates to unscaled overlay', () => {
  const center = projectSlidePointToViewport(50, 50, 0, 0, 3.6);
  assert.deepEqual(center, { x: 50, y: 50, inBounds: true });

  const offscreen = projectSlidePointToViewport(10, 50, 0, 0, 3.6);
  assert.equal(offscreen.inBounds, false);
});

test('resolveAssetUrl normalizes public asset paths cleanly', () => {
  assert.equal(resolveAssetUrl('/slides/real/test.webp'), '/slides/real/test.webp');
  assert.equal(resolveAssetUrl('https://example.com/a.jpg'), 'https://example.com/a.jpg');
  assert.equal(resolveAssetUrl('data:image/png;base64,abc'), 'data:image/png;base64,abc');
});

