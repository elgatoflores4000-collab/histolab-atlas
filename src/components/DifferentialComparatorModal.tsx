import { useEffect, useState } from 'react';
import { ArrowRightLeft, Microscope, X } from 'lucide-react';
import { FEATURED_EXAM_TRAPS, getTrapsForHito } from '../data/differentialGuides';
import { resolveAssetUrl } from '../utils/histologyLogic';
import type { HitoNumber, OrganSlide } from '../types/atlas';

interface DifferentialComparatorModalProps {
  organs: OrganSlide[];
  initialHito?: HitoNumber | 'all';
  onClose: () => void;
  onOpenOrgan: (organ: OrganSlide) => void;
}

const HITO_FILTERS: Array<{ value: HitoNumber | 'all'; label: string }> = [
  { value: 'all', label: 'Todos' },
  { value: 2, label: 'Hito 2' },
  { value: 3, label: 'Hito 3' },
  { value: 4, label: 'Hito 4' },
  { value: 5, label: 'Hito 5' },
];

export function DifferentialComparatorModal({
  organs,
  initialHito = 'all',
  onClose,
  onOpenOrgan,
}: DifferentialComparatorModalProps) {
  const [hitoFilter, setHitoFilter] = useState<HitoNumber | 'all'>(initialHito);
  const traps = getTrapsForHito(hitoFilter);
  const [activeTrapId, setActiveTrapId] = useState<string>(
    traps[0]?.id ?? FEATURED_EXAM_TRAPS[0].id
  );

  const activeTrap = traps.find((t) => t.id === activeTrapId) ?? traps[0] ?? FEATURED_EXAM_TRAPS[0];
  const organA = organs.find((o) => o.id === activeTrap.organAId) ?? null;
  const organB = organs.find((o) => o.id === activeTrap.organBId) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSelectFilter = (next: HitoNumber | 'all') => {
    setHitoFilter(next);
    const nextList = getTrapsForHito(next);
    if (nextList.length > 0) {
      setActiveTrapId(nextList[0].id);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Comparador de trampas de examen"
      data-testid="differential-comparator-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
          <div>
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-blue-700 dark:text-blue-400">
              Diagnóstico diferencial práctico · Hitos 2 al 5
            </p>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
              Trampas clásicas de examen: cómo no confundir placas
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar comparador diferencial"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Filtros por Hito */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800 dark:bg-slate-950/60 sm:px-6">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800/80">
            {HITO_FILTERS.map((f) => {
              const active = hitoFilter === f.value;
              return (
                <button
                  key={String(f.value)}
                  type="button"
                  onClick={() => handleSelectFilter(f.value)}
                  aria-pressed={active}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
            {traps.length} {traps.length === 1 ? 'duelo diagnóstico' : 'duelos diagnósticos'}
          </span>
        </div>

        {/* Cuerpo: Selector izquierdo + Tabla comparativa derecha */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden md:grid-cols-[270px_1fr]">
          {/* Lista de duelos */}
          <div className="clinical-scroll border-b border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/40 md:overflow-y-auto md:border-r md:border-b-0">
            <div className="flex gap-2 overflow-x-auto md:flex-col md:overflow-x-visible">
              {traps.map((trap) => {
                const isSelected = trap.id === activeTrap.id;
                return (
                  <button
                    key={trap.id}
                    type="button"
                    onClick={() => setActiveTrapId(trap.id)}
                    aria-pressed={isSelected}
                    className={`shrink-0 rounded-xl border px-3.5 py-2.5 text-left transition-colors md:w-full ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 text-slate-950 dark:border-blue-500 dark:bg-blue-950/50 dark:text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span className="font-mono-tabular block text-[10px] font-semibold uppercase tracking-[0.08em] text-blue-700 dark:text-blue-400">
                      Hito {trap.hito}
                    </span>
                    <span className="mt-0.5 block font-display text-xs font-bold leading-snug">
                      {trap.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detalle del duelo seleccionado */}
          <div className="clinical-scroll flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
                <ArrowRightLeft className="h-4 w-4 shrink-0" />
                <span>Confusión frecuente en microscopía</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {activeTrap.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeTrap.fatalMistake}
              </p>
            </div>

            {/* Vista previa rápida de ambas placas reales */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {organA && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900">
                    <img
                      src={resolveAssetUrl(organA.thumbnailUrl)}
                      alt={organA.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-slate-950 dark:text-white">
                        {activeTrap.organAName}
                      </p>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {organA.stain}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenOrgan(organA);
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <Microscope className="h-3.5 w-3.5" />
                      <span>Ver placa</span>
                    </button>
                  </div>
                </div>
              )}

              {organB && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900">
                    <img
                      src={resolveAssetUrl(organB.thumbnailUrl)}
                      alt={organB.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-slate-950 dark:text-white">
                        {activeTrap.organBName}
                      </p>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {organB.stain}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenOrgan(organB);
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <Microscope className="h-3.5 w-3.5" />
                      <span>Ver placa</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Tabla criterio por criterio */}
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/70">
                    <th className="px-3.5 py-2.5 font-semibold text-slate-700 dark:text-slate-300">
                      Criterio clave
                    </th>
                    <th className="px-3.5 py-2.5 font-bold text-blue-800 dark:text-blue-300">
                      {activeTrap.organAName}
                    </th>
                    <th className="px-3.5 py-2.5 font-bold text-emerald-800 dark:text-emerald-300">
                      {activeTrap.organBName}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {activeTrap.decisiveCriteria.map((row) => (
                    <tr key={row.criterion} className="align-top">
                      <td className="px-3.5 py-3 font-semibold text-slate-900 dark:text-slate-100">
                        {row.criterion}
                      </td>
                      <td className="px-3.5 py-3 leading-relaxed text-slate-700 dark:text-slate-300">
                        {row.thisOrgan}
                      </td>
                      <td className="px-3.5 py-3 leading-relaxed text-slate-700 dark:text-slate-300">
                        {row.otherOrgan}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Regla de oro para el examen */}
            <div className="rounded-xl border border-amber-300/80 bg-amber-50 px-4 py-3.5 dark:border-amber-500/35 dark:bg-amber-950/35">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-amber-800 dark:text-amber-300">
                Regla de oro para el examen práctico
              </p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-slate-900 dark:text-amber-100">
                {activeTrap.quickMemoryRule}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
