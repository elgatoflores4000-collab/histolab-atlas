import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react';
import {
  ArrowLeft,
  ArrowRightLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  GraduationCap,
  Grid3x3,
  Loader2,
  Maximize2,
  Minimize2,
  Minus,
  Moon,
  PanelLeftOpen,
  Plus,
  RotateCcw,
  Sun,
  Tag,
  X,
} from 'lucide-react';
import type { ObjectiveLevel, OrganSlide, StructureNode } from '../types/atlas';
import {
  computePixelMask,
  type MaskComputationResult,
  type SlidePixelAnalysis,
} from '../utils/pixelSegmentation';
import { clamp, clampPanOffset, projectSlidePointToViewport, resolveAssetUrl } from '../utils/histologyLogic';
import { loadAndAnalyzeSlideImage, paintMasksToCanvas } from '../services/maskRenderer';
import { MicroscopeDifferentialTab } from './MicroscopeDifferentialTab';

interface FullscreenMicroscopeProps {
  organ: OrganSlide;
  allOrgans: OrganSlide[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSelectOrgan: (organ: OrganSlide) => void;
  onClose: () => void;
}

const OBJECTIVES: ObjectiveLevel[] = ['4x', '10x', '40x'];

const OBJECTIVE_META: Record<
  ObjectiveLevel,
  { label: string; total: string; scope: string; tip: string }
> = {
  '4x': {
    label: '4x',
    total: '40x total',
    scope: 'Panorámica y capas principales',
    tip: 'Objetivo 4x — Panorámica general',
  },
  '10x': {
    label: '10x',
    total: '100x total',
    scope: 'Tejidos y unidades funcionales',
    tip: 'Objetivo 10x — Aumento intermedio',
  },
  '40x': {
    label: '40x',
    total: '400x total',
    scope: 'Detalle celular y citología',
    tip: 'Objetivo 40x — Gran aumento celular',
  },
};

/** Amarillo luminoso translúcido con borde discontinuo de alto contraste sobre H&E */
const ACTIVE_FOCUS_FILL = '#FACC15';
const ACTIVE_FOCUS_BORDER = '#FFE600';
const MAX_OPTICAL_ZOOM = 8;

type InspectorTab = 'microscope' | 'differential' | 'book';
type MicroGridMode = 'off' | '64x40' | '128x80';

/** Formatea **negritas** de notas bibliográficas sin inyectar HTML crudo */
function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-950 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function FullscreenMicroscope({
  organ,
  allOrgans,
  theme,
  onToggleTheme,
  onSelectOrgan,
  onClose,
}: FullscreenMicroscopeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportContainerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [objective, setObjective] = useState<ObjectiveLevel>('4x');
  const plate = organ.objectives[objective];

  const [zoom, setZoom] = useState<number>(plate.defaultZoom);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showShading, setShowShading] = useState<boolean>(true);
  const [maskOpacity, setMaskOpacity] = useState<number>(0.36);
  const [showOfficialLabels, setShowOfficialLabels] = useState<boolean>(true);
  const [microGridMode, setMicroGridMode] = useState<MicroGridMode>('off');
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [revealedQuizIds, setRevealedQuizIds] = useState<Record<string, boolean>>({});
  const [isNativeFullscreen, setIsNativeFullscreen] = useState<boolean>(false);
  const [mobilePanelOpen, setMobilePanelOpen] = useState<boolean>(false);
  const [showDifferentialTab, setShowDifferentialTab] = useState<boolean>(false);

  const [activeExtractedPlateId, setActiveExtractedPlateId] = useState<string | null>(null);
  const [activeBookPlateId, setActiveBookPlateId] = useState<string | null>(null);
  const [stageAspectRatio, setStageAspectRatio] = useState<number | null>(null);
  const [viewportSize, setViewportSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  // Slide H&E pixel analysis state
  const [analysis, setAnalysis] = useState<SlidePixelAnalysis | null>(null);
  const [analyzingSlide, setAnalyzingSlide] = useState<boolean>(false);

  // Pointer drag state
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
  }>({ active: false, moved: false, startX: 0, startY: 0, origPanX: 0, origPanY: 0 });

  useEffect(() => {
    const el = viewportContainerRef.current;
    if (!el) return;
    const updateSize = () => {
      setViewportSize({ width: el.clientWidth, height: el.clientHeight });
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const bookPlates = useMemo(() => organ.bookPlates ?? [], [organ.bookPlates]);
  const activeBookPlate = useMemo(
    () => bookPlates.find((b) => b.id === activeBookPlateId) ?? null,
    [bookPlates, activeBookPlateId]
  );

  const extractedPlates = useMemo(() => organ.extractedPlates ?? [], [organ.extractedPlates]);
  // Solo mostrar en la barra inferior tinciones especiales genuinas (no H&E duplicado)
  const specialStainPlates = useMemo(
    () =>
      extractedPlates.filter(
        (p) =>
          !OBJECTIVES.some((o) => organ.objectives[o].imageUrl === p.imageUrl) &&
          !/^h&e$/i.test(p.stain.trim()) &&
          !/histology guide/i.test(p.institution)
      ),
    [extractedPlates, organ.objectives]
  );
  const activeExtractedPlate = useMemo(
    () => extractedPlates.find((p) => p.id === activeExtractedPlateId) ?? null,
    [extractedPlates, activeExtractedPlateId]
  );
  const matchingNativeExtractedPlate = useMemo(
    () => extractedPlates.find((p) => p.imageUrl === plate.imageUrl) ?? null,
    [extractedPlates, plate.imageUrl]
  );
  const isShowingAlternatePlate = Boolean(
    !activeBookPlate && activeExtractedPlate && activeExtractedPlate.imageUrl !== plate.imageUrl
  );

  const activeTab: InspectorTab = activeBookPlate
    ? 'book'
    : showDifferentialTab
      ? 'differential'
      : 'microscope';

  // Clean unlabeled image used for pixel mask rendering
  const analysisImageUrl = activeBookPlate
    ? activeBookPlate.imageUrl
    : activeExtractedPlate
      ? activeExtractedPlate.imageUrl
      : plate.imageUrl;

  // Official university labeled twin (*_etq.jpg) when available
  const activeLabeledUrl = activeBookPlate
    ? undefined
    : activeExtractedPlate?.labeledImageUrl ??
      (!activeExtractedPlate ? matchingNativeExtractedPlate?.labeledImageUrl : undefined);

  const activeStageImageUrl =
    showOfficialLabels && activeLabeledUrl ? activeLabeledUrl : analysisImageUrl;

  const activeStructures = useMemo(
    () =>
      activeBookPlate
        ? activeBookPlate.structures
        : activeExtractedPlate?.structures && activeExtractedPlate.structures.length > 0
          ? activeExtractedPlate.structures
          : isShowingAlternatePlate
            ? []
            : plate.structures,
    [activeBookPlate, activeExtractedPlate, isShowingAlternatePlate, plate.structures]
  );

  const canShadeActiveStage = activeStructures.length > 0;
  const isWzarAspect = analysisImageUrl.includes('/slides/real/wzar_');

  const stagePixelSize = useMemo(() => {
    const ar = stageAspectRatio ?? (isWzarAspect ? 700 / 450 : 16 / 9);
    if (viewportSize.width <= 0 || viewportSize.height <= 0) return null;
    const padX = viewportSize.width >= 640 ? 48 : 24;
    const padY = 40;
    const availW = Math.max(240, viewportSize.width - padX);
    const availH = Math.max(200, viewportSize.height - padY);
    const fittedW = Math.min(availW, availH * ar);
    const fittedH = fittedW / ar;
    return {
      width: Math.floor(fittedW),
      height: Math.floor(fittedH),
    };
  }, [viewportSize, stageAspectRatio, isWzarAspect]);

  const selectedIndex = useMemo(
    () => activeStructures.findIndex((s) => s.id === selectedId),
    [activeStructures, selectedId]
  );
  const selectedStructure = selectedIndex >= 0 ? activeStructures[selectedIndex] : null;

  // Load and analyze clean image at 720px resolution for crisp epithelial masking
  useEffect(() => {
    let cancelled = false;
    setAnalyzingSlide(true);
    setStageAspectRatio(null);
    loadAndAnalyzeSlideImage(analysisImageUrl)
      .then((res) => {
        if (!cancelled) {
          setAnalysis(res);
          if (res.width > 0 && res.height > 0) {
            setStageAspectRatio(res.width / res.height);
          }
          setAnalyzingSlide(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAnalysis(null);
          setAnalyzingSlide(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [analysisImageUrl]);

  const handleSelectObjective = useCallback(
    (nextObj: ObjectiveLevel) => {
      const nextPlate = organ.objectives[nextObj];
      setActiveBookPlateId(null);
      setActiveExtractedPlateId(null);
      setShowDifferentialTab(false);
      setObjective(nextObj);
      setZoom(nextPlate.defaultZoom);
      setPanX(0);
      setPanY(0);
      setSelectedId(null);
      setHoveredId(null);
    },
    [organ.objectives]
  );

  const handleSelectBookPlate = useCallback((bookId: string | null) => {
    setActiveExtractedPlateId(null);
    setShowDifferentialTab(false);
    setActiveBookPlateId(bookId);
    setZoom(1);
    setPanX(0);
    setPanY(0);
    setSelectedId(null);
    setHoveredId(null);
  }, []);

  const handleSelectSpecialStain = useCallback(
    (plateId: string) => {
      setActiveBookPlateId(null);
      setShowDifferentialTab(false);
      if (activeExtractedPlateId === plateId) {
        setActiveExtractedPlateId(null);
        setZoom(plate.defaultZoom);
      } else {
        setActiveExtractedPlateId(plateId);
        setZoom(1);
      }
      setPanX(0);
      setPanY(0);
      setSelectedId(null);
      setHoveredId(null);
    },
    [activeExtractedPlateId, plate.defaultZoom]
  );

  const handleSwitchTab = (tab: InspectorTab) => {
    if (tab === 'microscope') {
      setShowDifferentialTab(false);
      setActiveBookPlateId(null);
      setActiveExtractedPlateId(null);
      setZoom(plate.defaultZoom);
      setPanX(0);
      setPanY(0);
      setSelectedId(null);
    } else if (tab === 'differential') {
      setActiveBookPlateId(null);
      setSelectedId(null);
      setShowDifferentialTab(true);
    } else if (tab === 'book' && bookPlates.length > 0) {
      handleSelectBookPlate(activeBookPlate?.id ?? bookPlates[0].id);
    }
  };

  // Focus & smoothly center on a structure
  const handleSelectStructure = useCallback(
    (structure: StructureNode) => {
      setShowDifferentialTab(false);
      setSelectedId(structure.id);
      setMobilePanelOpen(true);
      if (quizMode) {
        setRevealedQuizIds((prev) => ({ ...prev, [structure.id]: true }));
      }
      const targetZoom = Math.max(zoom, 1.15);
      setZoom(targetZoom);
      const [ax, ay] = structure.anchor;
      setPanX(clampPanOffset(50 - ax, targetZoom));
      setPanY(clampPanOffset(50 - ay, targetZoom));
    },
    [quizMode, zoom]
  );

  const handleStepStructure = useCallback(
    (dir: -1 | 1) => {
      if (activeStructures.length === 0) return;
      const base = selectedIndex >= 0 ? selectedIndex : 0;
      const nextIdx = (base + dir + activeStructures.length) % activeStructures.length;
      handleSelectStructure(activeStructures[nextIdx]);
    },
    [activeStructures, selectedIndex, handleSelectStructure]
  );

  const handleZoomStep = useCallback((delta: number) => {
    setZoom((prev) => {
      const scaledDelta = prev >= 3 && Math.abs(delta) < 0.6 ? delta * 1.75 : delta;
      const next = Number(clamp(prev + scaledDelta, 1, MAX_OPTICAL_ZOOM).toFixed(2));
      setPanX((px) => clampPanOffset(px, next));
      setPanY((py) => clampPanOffset(py, next));
      return next;
    });
  }, []);

  // Keyboard shortcuts: Escape closes detail first, then microscope; +/- zoom; Left/Right step structures
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedId) {
          setSelectedId(null);
        } else {
          onClose();
        }
      } else if (selectedId && e.key === 'ArrowRight') {
        e.preventDefault();
        handleStepStructure(1);
      } else if (selectedId && e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStepStructure(-1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleZoomStep(0.5);
      } else if (e.key === '-') {
        e.preventDefault();
        handleZoomStep(-0.5);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, selectedId, handleStepStructure, handleZoomStep]);

  useEffect(() => {
    const onFsChange = () => {
      setIsNativeFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleNativeFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Iframe sandbox may restrict native fullscreen; viewport already occupies 100%.
    }
  };

  const handleCycleMicroGrid = () => {
    setMicroGridMode((prev) =>
      prev === 'off' ? '64x40' : prev === '64x40' ? '128x80' : 'off'
    );
  };

  // Compute pixel masks for every active structure
  const computedMasks = useMemo(() => {
    if (!analysis || !canShadeActiveStage) return new Map<string, MaskComputationResult>();
    const map = new Map<string, MaskComputationResult>();
    for (const s of activeStructures) {
      map.set(s.id, computePixelMask(analysis, s.maskRecipe));
    }
    return map;
  }, [analysis, canShadeActiveStage, activeStructures]);

  // Paint translucent luminous yellow organic masks with crisp dashed borders
  useEffect(() => {
    const canvas = maskCanvasRef.current;
    if (!canvas) return;
    if (!showShading || !canShadeActiveStage || computedMasks.size === 0) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const activeFocusId = selectedId ?? hoveredId;
    const opacityScale = maskOpacity / 0.36;
    const layers: Array<{
      result: MaskComputationResult;
      color: string;
      borderColor?: string;
      fillAlpha: number;
      borderAlpha: number;
      dashedBorder?: boolean;
    }> = [];

    if (activeFocusId) {
      const focusStruct = activeStructures.find((s) => s.id === activeFocusId);
      const focusMask = computedMasks.get(activeFocusId);
      if (focusStruct && focusMask) {
        layers.push({
          result: focusMask,
          color: ACTIVE_FOCUS_FILL,
          borderColor: ACTIVE_FOCUS_BORDER,
          fillAlpha: Math.min(0.72, 0.34 * opacityScale),
          borderAlpha: 0.98,
          dashedBorder: true,
        });
      }
    } else {
      for (const s of activeStructures) {
        const res = computedMasks.get(s.id);
        if (!res) continue;
        layers.push({
          result: res,
          color: ACTIVE_FOCUS_FILL,
          borderColor: ACTIVE_FOCUS_BORDER,
          fillAlpha: Math.min(0.28, 0.12 * opacityScale),
          borderAlpha: 0.65,
          dashedBorder: true,
        });
      }
    }

    paintMasksToCanvas(canvas, layers);
  }, [
    computedMasks,
    hoveredId,
    maskOpacity,
    activeStructures,
    selectedId,
    showShading,
    canShadeActiveStage,
  ]);

  const handleRecenter = () => {
    setZoom(activeTab === 'microscope' && !isShowingAlternatePlate ? plate.defaultZoom : 1);
    setPanX(0);
    setPanY(0);
  };

  const handleWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.35 : -0.35;
    handleZoomStep(delta);
  };

  const clientPointToSlidePercent = (
    clientX: number,
    clientY: number
  ): [number, number] | null => {
    const stage = stageRef.current;
    if (!stage) return null;
    const rect = stage.getBoundingClientRect();
    const vx = ((clientX - rect.left) / rect.width) * 100;
    const vy = ((clientY - rect.top) / rect.height) * 100;
    const ax = (vx - 50) / zoom + 50 - panX;
    const ay = (vy - 50) / zoom + 50 - panY;
    if (ax < 0 || ax > 100 || ay < 0 || ay > 100) return null;
    return [ax, ay];
  };

  const hitTestStructureAtPercent = (px: number, py: number): StructureNode | null => {
    if (!analysis || computedMasks.size === 0) return null;
    let best: { s: StructureNode; count: number } | null = null;
    for (const s of activeStructures) {
      const res = computedMasks.get(s.id);
      if (!res || res.pixelCount === 0) continue;
      const gx = clamp(Math.floor((px / 100) * res.width), 0, res.width - 1);
      const gy = clamp(Math.floor((py / 100) * res.height), 0, res.height - 1);
      if (res.mask[gy * res.width + gx] > 0) {
        if (!best || res.pixelCount < best.count) {
          best = { s, count: res.pixelCount };
        }
      }
    }
    return best?.s ?? null;
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: panX,
      origPanY: panY,
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const dxPx = e.clientX - dragRef.current.startX;
    const dyPx = e.clientY - dragRef.current.startY;
    if (Math.abs(dxPx) > 4 || Math.abs(dyPx) > 4) {
      dragRef.current.moved = true;
    }
    const dxPct = (dxPx / rect.width) * (100 / zoom);
    const dyPct = (dyPx / rect.height) * (100 / zoom);
    setPanX(clampPanOffset(dragRef.current.origPanX + dxPct, zoom));
    setPanY(clampPanOffset(dragRef.current.origPanY + dyPct, zoom));
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const wasMoved = dragRef.current.moved;
    const wasActive = dragRef.current.active;
    dragRef.current.active = false;
    if (wasActive && !wasMoved && canShadeActiveStage) {
      const pt = clientPointToSlidePercent(e.clientX, e.clientY);
      if (pt) {
        const hit = hitTestStructureAtPercent(pt[0], pt[1]);
        if (hit) {
          handleSelectStructure(hit);
        }
      }
    }
  };

  const baseScaleMicrons = activeExtractedPlate?.scaleBarMicrons ?? plate.scaleBarMicrons;
  const effectiveMicrons = Math.max(5, Math.round(baseScaleMicrons / zoom));

  const gridCols = microGridMode === '128x80' ? 128 : 64;
  const gridRows = microGridMode === '128x80' ? 80 : 40;

  return (
    <div
      ref={containerRef}
      data-testid="fullscreen-microscope"
      data-objective={objective}
      data-selected-structure={selectedStructure?.id ?? ''}
      data-zoom={zoom.toFixed(2)}
      className="fixed inset-0 z-40 flex h-screen w-screen overflow-hidden bg-slate-100 text-slate-900 transition-colors dark:bg-[#07090E] dark:text-slate-100"
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          IZQUIERDA: PANEL ÚNICO DE ESTUDIO (ESTRUCTURAS, NO CONFUNDIR Y LIBRO)
      ═══════════════════════════════════════════════════════════════════════ */}
      <aside
        aria-label="Panel de estudio histológico"
        data-testid="study-panel-left"
        className={`fixed inset-y-0 left-0 z-30 flex h-full w-[350px] max-w-[92vw] shrink-0 flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-200 dark:border-white/10 dark:bg-[#0D111A] dark:shadow-2xl sm:w-[375px] lg:static lg:translate-x-0 xl:w-[395px] ${
          mobilePanelOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Cabecera fija con navegación Volver + selector Microscopio / No confundir / Libro */}
        <div className="shrink-0 border-b border-slate-200 px-4 pt-3.5 pb-3 dark:border-white/10">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Volver</span>
            </button>

            <p className="truncate font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.1em] text-blue-700 dark:text-blue-400">
              {activeTab === 'book'
                ? 'Lámina de Libro'
                : activeTab === 'differential'
                  ? 'Diferencial'
                  : isShowingAlternatePlate && activeExtractedPlate
                    ? activeExtractedPlate.stain
                    : `Objetivo ${OBJECTIVE_META[objective].label} · ${OBJECTIVE_META[objective].total}`}
            </p>

            <button
              type="button"
              onClick={() => setMobilePanelOpen(false)}
              aria-label="Cerrar panel de estudio"
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-2.5">
            <h1 className="truncate font-display text-base font-bold text-slate-950 dark:text-white">
              {organ.name}
            </h1>
            <p className="truncate font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
              {activeBookPlate
                ? activeBookPlate.source
                : activeExtractedPlate
                  ? `${activeExtractedPlate.institution} · ${activeExtractedPlate.stain}`
                  : `${organ.stain} · ${organ.subtitle}`}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Vista de lámina"
            className={`mt-3 grid gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.03] ${
              bookPlates.length > 0 ? 'grid-cols-3' : 'grid-cols-2'
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'microscope'}
              onClick={() => handleSwitchTab('microscope')}
              className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'microscope'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white'
              }`}
            >
              Microscopio
            </button>

            <button
              type="button"
              role="tab"
              data-testid="toggle-differential-tab"
              aria-selected={activeTab === 'differential'}
              onClick={() => handleSwitchTab('differential')}
              className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'differential'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white'
              }`}
            >
              <ArrowRightLeft className="h-3 w-3 shrink-0" />
              <span>No confundir</span>
            </button>

            {bookPlates.length > 0 && (
              <button
                type="button"
                role="tab"
                data-testid="toggle-book-plates"
                aria-selected={activeTab === 'book'}
                onClick={() => handleSwitchTab('book')}
                className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === 'book'
                    ? 'bg-[#FFE600] text-slate-950'
                    : 'text-slate-600 hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white'
                }`}
              >
                <BookOpen className="h-3 w-3 shrink-0" />
                <span>Libro ({bookPlates.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* CUERPO PRINCIPAL: Alterna entre NO CONFUNDIR, FICHA DE ESTRUCTURA y LISTA */}
        {activeTab === 'differential' ? (
          <MicroscopeDifferentialTab
            organ={organ}
            allOrgans={allOrgans}
            onSelectOrgan={onSelectOrgan}
          />
        ) : selectedStructure ? (
          <div
            data-testid="structure-deep-dive-panel"
            className="clinical-scroll flex flex-1 flex-col overflow-y-auto"
          >
            {/* Barra de navegación rápida entre estructuras */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/95 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-[#111724]/95">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Todas las estructuras</span>
              </button>

              {activeStructures.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleStepStructure(-1)}
                    aria-label="Estructura anterior"
                    title="Anterior"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono-tabular min-w-[40px] text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {selectedIndex + 1}/{activeStructures.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepStructure(1)}
                    aria-label="Siguiente estructura"
                    title="Siguiente"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Encabezado de la estructura seleccionada */}
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-4 dark:border-white/10 dark:bg-[#111724]">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-slate-950"
                  style={{ backgroundColor: ACTIVE_FOCUS_BORDER }}
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-amber-700 dark:text-[#FEF08A]">
                  {selectedStructure.category}
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-950 dark:text-white">
                {selectedStructure.name}
              </h3>
              {(selectedStructure.deepDive.sourceCitation || organ.sourceCitation) && (
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {selectedStructure.deepDive.sourceCitation ?? organ.sourceCitation}
                </p>
              )}
            </div>

            {/* Contenido didáctico completo y estructurado */}
            <div className="flex-1 space-y-5 p-5">
              {/* 1. Qué se observa */}
              <section>
                <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-amber-700 dark:text-[#FEF08A]">
                  Qué se observa
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {selectedStructure.shortRole}
                </p>
                {selectedStructure.deepDive.microCharacters &&
                  selectedStructure.deepDive.microCharacters.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5">
                      {selectedStructure.deepDive.microCharacters.map((char, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                          <span className="font-mono-tabular mt-0.5 text-[10px] font-bold text-amber-600 dark:text-[#FFE600]">
                            +
                          </span>
                          <span>{char}</span>
                        </li>
                      ))}
                    </ul>
                  )}
              </section>

              {/* 2. Qué se encuentra dentro */}
              {selectedStructure.deepDive.insideComponents.length > 0 &&
                !(
                  selectedStructure.deepDive.insideComponents.length === 1 &&
                  selectedStructure.deepDive.insideComponents[0].trim() ===
                    selectedStructure.shortRole.trim()
                ) && (
                  <section className="border-t border-slate-200 pt-4 dark:border-white/8">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-cyan-700 dark:text-cyan-300">
                      Qué se encuentra dentro
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {selectedStructure.deepDive.insideComponents.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: ACTIVE_FOCUS_BORDER }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

              {/* 3. ¿Para qué sirve? */}
              {selectedStructure.deepDive.functionDetail &&
                selectedStructure.deepDive.functionDetail.trim() !==
                  selectedStructure.shortRole.trim() && (
                  <section className="border-t border-slate-200 pt-4 dark:border-white/8">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-blue-700 dark:text-blue-300">
                      ¿Para qué sirve?
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      {selectedStructure.deepDive.functionDetail}
                    </p>
                  </section>
                )}

              {/* 4. Cómo diferenciarla */}
              {selectedStructure.deepDive.differentialNote && (
                <section className="border-t border-slate-200 pt-4 dark:border-white/8">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-emerald-700 dark:text-emerald-300">
                    Cómo diferenciarla
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedStructure.deepDive.differentialNote}
                  </p>
                </section>
              )}

              {/* 5. Pista adicional solo si no hay desglose interno */}
              {selectedStructure.deepDive.recognitionClues &&
                selectedStructure.deepDive.recognitionClues.trim() !==
                  selectedStructure.shortRole.trim() &&
                selectedStructure.deepDive.insideComponents.length === 0 && (
                  <section className="border-t border-slate-200 pt-4 dark:border-white/8">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-cyan-700 dark:text-cyan-300">
                      Cómo reconocerla al microscopio
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {renderFormattedText(selectedStructure.deepDive.recognitionClues)}
                    </p>
                  </section>
                )}

              {/* 6. Tinciones especiales */}
              {selectedStructure.deepDive.specialStainsNote && (
                <section className="border-t border-slate-200 pt-4 dark:border-white/8">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-violet-700 dark:text-violet-300">
                    Tinciones especiales
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedStructure.deepDive.specialStainsNote}
                  </p>
                </section>
              )}
            </div>
          </div>
        ) : (
          <div className="clinical-scroll flex flex-1 flex-col overflow-y-auto">
            {/* Contexto de la vista activa */}
            <div className="border-b border-slate-200 px-5 py-4 dark:border-white/10">
              {activeTab === 'book' && activeBookPlate ? (
                <div className="space-y-3" data-testid="book-plate-explanation">
                  {bookPlates.length > 1 && (
                    <div className="grid grid-cols-2 gap-2" data-testid="book-plates-section">
                      {bookPlates.map((bp) => {
                        const isCurrent = activeBookPlate.id === bp.id;
                        return (
                          <button
                            key={bp.id}
                            type="button"
                            onClick={() => handleSelectBookPlate(bp.id)}
                            aria-pressed={isCurrent}
                            className={`overflow-hidden rounded-lg border text-left transition-all ${
                              isCurrent
                                ? 'border-amber-500 ring-1 ring-amber-400 dark:border-[#FFE600] dark:ring-[#FFE600]'
                                : 'border-slate-200 hover:border-slate-400 dark:border-white/10 dark:hover:border-white/30'
                            }`}
                          >
                            <div className="aspect-[16/10] w-full bg-black">
                              <img
                                src={resolveAssetUrl(bp.imageUrl)}
                                alt={bp.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="bg-slate-900 px-2 py-1 dark:bg-slate-950/90">
                              <p className="truncate font-mono-tabular text-[10px] font-semibold text-[#FEF08A]">
                                {bp.book === 'ross'
                                  ? 'Ross 9.ª'
                                  : bp.book === 'gartner'
                                    ? 'Gartner 5.ª'
                                    : 'Geneser'}{' '}
                                · Lám. {bp.idx}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div>
                    <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      {activeBookPlate.title}
                    </h2>
                    <p className="mt-1 font-mono-tabular text-[11px] font-medium text-amber-700 dark:text-[#FEF08A]">
                      {activeBookPlate.source}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {renderFormattedText(activeBookPlate.explanation)}
                    </p>
                  </div>

                  {activeBookPlate.glossary.length > 0 && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                        Glosario de abreviaturas
                      </p>
                      <dl className="mt-1.5 space-y-1 text-[11px]">
                        {activeBookPlate.glossary.map(([abbr, def], idx) => (
                          <div key={`${abbr}-${idx}`} className="leading-snug">
                            <dt className="inline font-mono-tabular font-bold text-blue-700 dark:text-[#FFE600]">
                              {abbr}:{' '}
                            </dt>
                            <dd className="inline text-slate-700 dark:text-slate-300">{def}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                </div>
              ) : isShowingAlternatePlate && activeExtractedPlate ? (
                <div>
                  <h2 className="font-display text-base font-bold text-slate-950 dark:text-white">
                    {activeExtractedPlate.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeExtractedPlate.note}
                  </p>
                </div>
              ) : (
                <div>
                  <h2 className="font-display text-base font-bold text-slate-950 dark:text-white">
                    {OBJECTIVE_META[objective].scope}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {plate.objectiveOverview}
                  </p>
                </div>
              )}

              {/* Control discreto de translucidez del amarillo */}
              {showShading && canShadeActiveStage && (
                <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-white/8">
                  <label
                    htmlFor="mask-opacity-slider"
                    className="text-[11px] font-medium text-slate-600 dark:text-slate-400"
                  >
                    Opacidad del amarillo ({Math.round(maskOpacity * 100)}%)
                  </label>
                  <input
                    id="mask-opacity-slider"
                    type="range"
                    min={0.15}
                    max={0.85}
                    step={0.03}
                    value={maskOpacity}
                    onChange={(e) => setMaskOpacity(Number(e.target.value))}
                    className="h-1 w-28 accent-amber-500 dark:accent-yellow-400"
                  />
                </div>
              )}
            </div>

            {/* Lista numerada de estructuras anatómicas */}
            {activeStructures.length > 0 && (
              <div className="flex-1 space-y-2 p-4">
                <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                  {quizMode
                    ? `Modo repaso · ${activeStructures.length} estructuras ocultas`
                    : `Estructuras (${activeStructures.length}) — haz clic para iluminar y estudiar`}
                </p>

                {activeStructures.map((structure, idx) => {
                  const isHiddenQuiz = quizMode && !revealedQuizIds[structure.id];
                  const isHovered = hoveredId === structure.id;

                  return (
                    <button
                      key={structure.id}
                      type="button"
                      onClick={() => handleSelectStructure(structure)}
                      onMouseEnter={() => setHoveredId(structure.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className={`group flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                        isHovered
                          ? 'border-amber-500 bg-amber-50/80 text-slate-950 dark:border-[#FFE600]/70 dark:bg-[#FFE600]/10 dark:text-white'
                          : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-slate-300 hover:bg-slate-100/70 dark:border-white/8 dark:bg-white/[0.025] dark:text-slate-200 dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tabular flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/30 text-[10px] font-bold text-amber-900 dark:bg-[#FFE600]/20 dark:text-[#FFE600]">
                            {idx + 1}
                          </span>
                          <span className="truncate font-display text-sm font-semibold text-slate-950 dark:text-white">
                            {isHiddenQuiz
                              ? 'Estructura oculta (clic para revelar)'
                              : structure.name}
                          </span>
                        </div>
                        <p className="mt-0.5 pl-7 text-[11px] text-slate-500 dark:text-slate-400">
                          {structure.category}
                        </p>
                        {!isHiddenQuiz && (
                          <p className="mt-1.5 line-clamp-2 pl-7 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {structure.shortRole}
                          </p>
                        )}
                      </div>
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-600 dark:text-slate-500 dark:group-hover:text-[#FFE600]" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </aside>

      {/* ═══════════════════════════════════════════════════════════════════════
          DERECHA: ESCENARIO ÓPTICO 100% DESPEJADO + BARRA INFERIOR DE TAREAS
      ═══════════════════════════════════════════════════════════════════════ */}
      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-200/80 transition-colors dark:bg-[#07090E]">
        {/* Botones superiores mínimos (Móvil Estudio + Modo Día/Noche + Pantalla completa) */}
        <div className="pointer-events-none absolute inset-x-4 top-3 z-20 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobilePanelOpen(true)}
            aria-label="Abrir panel de estudio"
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white/95 px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md hover:bg-slate-50 dark:border-white/12 dark:bg-slate-950/88 dark:text-slate-200 dark:hover:bg-white/10 lg:hidden"
          >
            <PanelLeftOpen className="h-4 w-4" />
            <span>Estudio</span>
          </button>
          <div className="hidden lg:block" />
          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              data-testid="microscope-theme-toggle"
              aria-label={theme === 'dark' ? 'Cambiar a modo día' : 'Cambiar a modo noche'}
              title={theme === 'dark' ? 'Cambiar a modo día' : 'Cambiar a modo noche'}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white/95 px-3 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-colors hover:bg-slate-50 dark:border-white/12 dark:bg-slate-950/88 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Día</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-700" />
                  <span className="hidden sm:inline">Noche</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleToggleNativeFullscreen}
              aria-label={isNativeFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              title={isNativeFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 bg-white/95 text-slate-700 shadow-sm backdrop-blur-md transition-colors hover:bg-slate-50 hover:text-slate-950 dark:border-white/12 dark:bg-slate-950/88 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {isNativeFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* VISOR ÓPTICO INTERACTIVO (SIN BARRAS FLOTANTES ESTORBANDO LA LÁMINA) */}
        <div
          ref={viewportContainerRef}
          className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4 sm:p-6"
          onWheel={handleWheel}
        >
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={
              stagePixelSize
                ? { width: `${stagePixelSize.width}px`, height: `${stagePixelSize.height}px` }
                : {
                    aspectRatio: stageAspectRatio
                      ? `${stageAspectRatio}`
                      : isWzarAspect
                        ? '700 / 450'
                        : '16 / 9',
                    width: '100%',
                  }
            }
            className={`relative shrink-0 select-none overflow-hidden rounded-2xl border border-slate-300 bg-black shadow-[0_18px_50px_rgba(15,23,42,0.22)] dark:border-white/10 dark:shadow-[0_24px_80px_rgba(0,0,0,0.85)] ${
              dragRef.current.active ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Lámina + máscara orgánica amarilla con borde discontinuo + micro-cuadrícula opcional */}
            <div
              className="relative h-full w-full will-change-transform"
              style={{
                transform: `scale(${zoom}) translate(${panX}%, ${panY}%)`,
                transformOrigin: '50% 50%',
                transition: dragRef.current.active
                  ? 'none'
                  : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <img
                src={resolveAssetUrl(activeStageImageUrl)}
                onLoad={(e) => {
                  const img = e.currentTarget;
                  if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                    setStageAspectRatio(img.naturalWidth / img.naturalHeight);
                  }
                }}
                alt={
                  activeBookPlate
                    ? `${activeBookPlate.title} — ${activeBookPlate.source}`
                    : activeExtractedPlate
                      ? `${activeExtractedPlate.title} — ${activeExtractedPlate.institution}`
                      : `Microfotografía ${organ.name} en ${objective}`
                }
                draggable={false}
                className="h-full w-full object-fill"
              />

              <canvas
                ref={maskCanvasRef}
                data-testid="pixel-mask-canvas"
                className={`pointer-events-none absolute inset-0 h-full w-full ${
                  canShadeActiveStage ? '' : 'hidden'
                }`}
              />

              {/* Micro-cuadrícula de precisión opcional (64×40 o 128×80) */}
              {microGridMode !== 'off' && (
                <svg
                  data-testid="micro-grid-overlay"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox={`0 0 ${gridCols} ${gridRows}`}
                  preserveAspectRatio="none"
                >
                  <defs>
                    <pattern
                      id={`micro-grid-minor-${gridCols}`}
                      width="1"
                      height="1"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 1 0 L 0 0 0 1"
                        fill="none"
                        stroke="rgba(15,23,42,0.22)"
                        strokeWidth={0.05}
                      />
                    </pattern>
                    <pattern
                      id={`micro-grid-major-${gridCols}`}
                      width="8"
                      height="8"
                      patternUnits="userSpaceOnUse"
                    >
                      <rect
                        width="8"
                        height="8"
                        fill={`url(#micro-grid-minor-${gridCols})`}
                      />
                      <path
                        d="M 8 0 L 0 0 0 8"
                        fill="none"
                        stroke="rgba(15,23,42,0.48)"
                        strokeWidth={0.1}
                      />
                    </pattern>
                  </defs>
                  <rect
                    width={gridCols}
                    height={gridRows}
                    fill={`url(#micro-grid-major-${gridCols})`}
                  />
                </svg>
              )}
            </div>

            {/* Puntos amarillos interactivos sin escalar (siempre nítidos al hacer zoom) */}
            {canShadeActiveStage && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {activeStructures.map((s) => {
                  const pos = projectSlidePointToViewport(
                    s.anchor[0],
                    s.anchor[1],
                    panX,
                    panY,
                    zoom
                  );
                  if (!pos.inBounds) return null;
                  const isSelected = s.id === selectedId;
                  const isHovered = s.id === hoveredId;
                  const isActive = isSelected || isHovered;
                  const hiddenByQuiz = quizMode && !revealedQuizIds[s.id];
                  const flipLeft = pos.x > 66;

                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleSelectStructure(s)}
                      onMouseEnter={() => setHoveredId(s.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      aria-label={`Señalar ${s.name}`}
                      className="pointer-events-auto absolute flex items-center gap-1.5 transition-opacity"
                      style={{
                        left: `${pos.x}%`,
                        top: `${pos.y}%`,
                        transform: flipLeft
                          ? 'translate(calc(-100% + 7px), -50%)'
                          : 'translate(-7px, -50%)',
                        flexDirection: flipLeft ? 'row-reverse' : 'row',
                        zIndex: isSelected ? 25 : isHovered ? 20 : 10,
                      }}
                    >
                      <span
                        className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 border-slate-950 transition-transform ${
                          isActive
                            ? 'shadow-[0_0_0_2.5px_rgba(255,230,0,0.95),0_2px_10px_rgba(0,0,0,0.9)]'
                            : 'shadow-[0_0_0_1.5px_rgba(255,230,0,0.68),0_2px_8px_rgba(0,0,0,0.85)]'
                        }`}
                        style={{
                          backgroundColor: isActive ? ACTIVE_FOCUS_BORDER : ACTIVE_FOCUS_FILL,
                          transform: isActive ? 'scale(1.3)' : 'scale(1)',
                        }}
                      />
                      {isActive && (
                        <span className="whitespace-nowrap rounded-md border border-[#FFE600]/65 bg-slate-950/92 px-2 py-0.5 text-[11px] font-semibold text-[#FEF08A] shadow-lg backdrop-blur-md">
                          {hiddenByQuiz ? '¿Qué estructura es?' : s.name}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {analyzingSlide && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/50 backdrop-blur-[1px]">
                <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/90 px-4 py-2.5 text-xs font-medium text-white">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
                  <span>Cargando lámina...</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            BARRA INFERIOR DE TAREAS ÓPTICAS (OBJETIVOS · ZOOM 8× · CAPAS · ESCALA)
        ═══════════════════════════════════════════════════════════════════════ */}
        <footer
          aria-label="Controles del microscopio"
          data-testid="bottom-optical-taskbar"
          className="shrink-0 border-t border-slate-200 bg-white/96 px-4 py-2.5 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#0D111A]/96"
        >
          <div className="mx-auto flex flex-wrap items-center justify-between gap-3">
            {/* Grupo 1: Objetivos 4x · 10x · 40x (+ tinciones especiales si existen) */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                Aumento
              </span>
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.03]">
                {OBJECTIVES.map((obj) => {
                  const active =
                    activeTab !== 'book' && !isShowingAlternatePlate && objective === obj;
                  return (
                    <button
                      key={obj}
                      type="button"
                      onClick={() => handleSelectObjective(obj)}
                      aria-label={OBJECTIVE_META[obj].tip}
                      title={OBJECTIVE_META[obj].tip}
                      aria-pressed={active}
                      className={`font-mono-tabular whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                        active
                          ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/35'
                          : 'text-slate-700 hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                      }`}
                    >
                      {obj}
                    </button>
                  );
                })}
              </div>

              {specialStainPlates.length > 0 && (
                <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.03]">
                  {specialStainPlates.slice(0, 3).map((sp) => {
                    const active = activeExtractedPlate?.id === sp.id && activeTab !== 'book';
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => handleSelectSpecialStain(sp.id)}
                        aria-pressed={active}
                        title={`${sp.title} (${sp.stain})`}
                        className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-[#FFE600] text-slate-950'
                            : 'text-slate-700 hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                        }`}
                      >
                        {sp.stain}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Grupo 2: Zoom hasta 8.0× y encuadre */}
            <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.03]">
              <button
                type="button"
                onClick={() => handleZoomStep(-0.4)}
                aria-label="Alejar zoom"
                title="Alejar zoom (-)"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span
                data-testid="zoom-readout"
                className="font-mono-tabular min-w-[48px] text-center text-xs font-semibold text-slate-900 dark:text-slate-200"
              >
                {zoom.toFixed(2)}×
              </span>
              <button
                type="button"
                onClick={() => handleZoomStep(0.4)}
                aria-label="Acercar zoom"
                title="Acercar zoom hasta 8x (+)"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Plus className="h-4 w-4" />
              </button>
              <span className="mx-0.5 h-4 w-px bg-slate-300 dark:bg-white/12" />
              <button
                type="button"
                onClick={handleRecenter}
                aria-label="Centrar lámina"
                title="Centrar lámina"
                className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-white hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Centrar</span>
              </button>
            </div>

            {/* Grupo 3: Capas de estudio, Micro-cuadrícula y Escala micrométrica */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/10 dark:bg-white/[0.03]">
                <button
                  type="button"
                  onClick={() => setShowShading((v) => !v)}
                  aria-label={
                    showShading ? 'Ocultar sombreado amarillo' : 'Mostrar sombreado amarillo'
                  }
                  title={showShading ? 'Ocultar sombreado amarillo' : 'Mostrar sombreado amarillo'}
                  aria-pressed={showShading}
                  className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-xs font-medium transition-colors ${
                    showShading
                      ? 'bg-amber-400/35 text-amber-950 hover:bg-amber-400/50 dark:bg-[#FFE600]/20 dark:text-[#FFE600] dark:hover:bg-[#FFE600]/30'
                      : 'text-slate-500 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  {showShading ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  <span className="hidden xl:inline">Sombreado</span>
                </button>

                <button
                  type="button"
                  onClick={handleCycleMicroGrid}
                  data-testid="toggle-micro-grid"
                  aria-label="Alternar micro-cuadrícula de precisión"
                  title="Micro-cuadrícula de precisión (64×40 / 128×80)"
                  aria-pressed={microGridMode !== 'off'}
                  className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-xs font-medium transition-colors ${
                    microGridMode !== 'off'
                      ? 'bg-cyan-600/20 text-cyan-900 dark:bg-cyan-500/25 dark:text-cyan-300'
                      : 'text-slate-500 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  <Grid3x3 className="h-3.5 w-3.5" />
                  <span className="font-mono-tabular hidden xl:inline">
                    {microGridMode === 'off' ? 'Malla' : microGridMode}
                  </span>
                </button>

                {activeLabeledUrl && (
                  <button
                    type="button"
                    onClick={() => setShowOfficialLabels((v) => !v)}
                    aria-label={
                      showOfficialLabels
                        ? 'Ocultar etiquetas oficiales'
                        : 'Mostrar etiquetas oficiales'
                    }
                    title={
                      showOfficialLabels
                        ? 'Ocultar etiquetas oficiales'
                        : 'Mostrar etiquetas oficiales'
                    }
                    aria-pressed={showOfficialLabels}
                    data-testid="toggle-official-labels"
                    className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-xs font-medium transition-colors ${
                      showOfficialLabels
                        ? 'bg-blue-600/20 text-blue-900 dark:bg-blue-500/25 dark:text-blue-300'
                        : 'text-slate-500 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white'
                    }`}
                  >
                    <Tag className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">Etiquetas</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setQuizMode((v) => !v)}
                  aria-label="Alternar modo repaso"
                  title="Modo repaso (oculta nombres hasta hacer clic)"
                  aria-pressed={quizMode}
                  className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-xs font-medium transition-colors ${
                    quizMode
                      ? 'bg-emerald-600/20 text-emerald-900 dark:bg-emerald-500/25 dark:text-emerald-300'
                      : 'text-slate-500 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline">Repaso</span>
                </button>
              </div>

              {/* Barra de escala micrométrica calibrada */}
              <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-3 py-1.5 dark:border-white/10 dark:bg-white/[0.03] md:flex">
                <span className="block h-1.5 w-10 border-x-2 border-b-2 border-slate-900 dark:border-white/85" />
                <span className="font-mono-tabular whitespace-nowrap text-[11px] font-medium text-slate-900 dark:text-white">
                  {effectiveMicrons} µm
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
