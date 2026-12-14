import { resolveAssetUrl } from '../utils/histologyLogic';
import {
  analyzeSlidePixels,
  extractSmoothContourPaths,
  hexToRgb,
  type MaskComputationResult,
  type SlidePixelAnalysis,
} from '../utils/pixelSegmentation';

const ANALYSIS_WIDTH = 720;
const VECTOR_SCALE = 2; // 1440x960 HiDPI vector canvas crispness even at 8x zoom
const MAX_ANALYSIS_CACHE = 24;
const analysisCache = new Map<string, Promise<SlidePixelAnalysis>>();
const contourCache = new WeakMap<Uint8Array, Array<Array<[number, number]>>>();

function getCachedContours(
  mask: Uint8Array,
  width: number,
  height: number
): Array<Array<[number, number]>> {
  const existing = contourCache.get(mask);
  if (existing) return existing;
  const loops = extractSmoothContourPaths(mask, width, height, 1);
  contourCache.set(mask, loops);
  return loops;
}

/**
 * Loads an image URL into a high-resolution offscreen canvas (720px wide, ~720x480 grid) and caches
 * its Ruifrok-Johnston H&E optical density + Sobel gradient maps for crisp epithelial borders even at 8x zoom.
 */
export function loadAndAnalyzeSlideImage(imageUrl: string): Promise<SlidePixelAnalysis> {
  const existing = analysisCache.get(imageUrl);
  if (existing) {
    // Refresh LRU order
    analysisCache.delete(imageUrl);
    analysisCache.set(imageUrl, existing);
    return existing;
  }

  if (analysisCache.size >= MAX_ANALYSIS_CACHE) {
    const oldestKey = analysisCache.keys().next().value;
    if (oldestKey !== undefined) {
      analysisCache.delete(oldestKey);
    }
  }

  const promise = new Promise<SlidePixelAnalysis>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const aspect = img.naturalHeight / Math.max(1, img.naturalWidth);
        const w = ANALYSIS_WIDTH;
        const h = Math.max(60, Math.round(w * aspect));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          reject(new Error('No se pudo inicializar el contexto 2D del analizador H&E.'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        resolve(analyzeSlidePixels(imgData.data, w, h));
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error(`No se pudo cargar la microfotografía: ${imageUrl}`));
    img.src = resolveAssetUrl(imageUrl);
  });

  analysisCache.set(imageUrl, promise);
  return promise;
}

/**
 * Paints one or more computed pixel-exact biological masks onto a HiDPI (2x) transparent overlay canvas:
 *  1) Smooth translucent organic fill strictly following the H&E tissue segmentation mask.
 *  2) Anti-aliased Marching Squares + Chaikin vector dashed perimeter (línea-espacio-línea)
 *     with a subtle dark contrast halo so yellow borders pop crisply over both pale mucosa and dark nuclei.
 */
export function paintMasksToCanvas(
  canvas: HTMLCanvasElement,
  layers: Array<{
    result: MaskComputationResult;
    color: string;
    borderColor?: string;
    fillAlpha: number;
    borderAlpha: number;
    dashedBorder?: boolean;
  }>
) {
  if (layers.length === 0) {
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  const { width, height } = layers[0].result;
  const targetW = width * VECTOR_SCALE;
  const targetH = height * VECTOR_SCALE;
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, targetW, targetH);

  // Reusable offscreen fill canvas at native 720px analysis resolution
  const fillCanvas = document.createElement('canvas');
  fillCanvas.width = width;
  fillCanvas.height = height;
  const fillCtx = fillCanvas.getContext('2d');

  for (const layer of layers) {
    const [rFill, gFill, bFill] = hexToRgb(layer.color);
    const fillA = Math.round(Math.max(0, Math.min(1, layer.fillAlpha)) * 255);
    const borderAlpha = Math.max(0, Math.min(1, layer.borderAlpha));
    const useDashed = layer.dashedBorder ?? true;
    const rawMask = layer.result.mask;

    // Pass 1: Smooth translucent interior tissue fill
    if (fillCtx && fillA > 0) {
      const imgData = fillCtx.createImageData(width, height);
      const buf = imgData.data;
      for (let i = 0; i < rawMask.length; i++) {
        if (rawMask[i] === 0) continue;
        const idx = i * 4;
        buf[idx] = rFill;
        buf[idx + 1] = gFill;
        buf[idx + 2] = bFill;
        buf[idx + 3] = fillA;
      }
      fillCtx.putImageData(imgData, 0, 0);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(fillCanvas, 0, 0, targetW, targetH);
      ctx.restore();
    }

    // Pass 2: Smooth Marching Squares + Chaikin vector dashed perimeter
    if (borderAlpha > 0) {
      const loops = getCachedContours(rawMask, width, height);
      if (loops.length === 0) continue;

      const borderHex = layer.borderColor ?? layer.color;
      const [rB, gB, bB] = hexToRgb(borderHex);

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (useDashed) {
        ctx.setLineDash([12, 8]);
      } else {
        ctx.setLineDash([]);
      }

      ctx.beginPath();
      for (const loop of loops) {
        if (loop.length < 3) continue;
        ctx.moveTo(loop[0][0] * VECTOR_SCALE, loop[0][1] * VECTOR_SCALE);
        for (let k = 1; k < loop.length; k++) {
          ctx.lineTo(loop[k][0] * VECTOR_SCALE, loop[k][1] * VECTOR_SCALE);
        }
        ctx.closePath();
      }

      // Subtle dark contrast halo underneath active yellow dashed line so pale mucosa borders stay crisp
      if (borderAlpha >= 0.7) {
        ctx.strokeStyle = `rgba(15, 23, 42, ${(borderAlpha * 0.48).toFixed(2)})`;
        ctx.lineWidth = useDashed ? 3.8 : 3.0;
        ctx.stroke();
      }

      // Primary vivid luminous yellow vector stroke
      ctx.strokeStyle = `rgba(${rB}, ${gB}, ${bB}, ${borderAlpha.toFixed(2)})`;
      ctx.lineWidth = borderAlpha >= 0.7 ? 2.2 : 1.6;
      ctx.stroke();
      ctx.restore();
    }
  }
}
