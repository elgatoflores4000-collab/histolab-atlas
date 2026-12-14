import { useState } from 'react';
import {
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Layers,
  MousePointerClick,
} from 'lucide-react';
import { ATLAS_HITOS } from '../data/atlasCurriculum';
import { FEATURED_EXAM_TRAPS } from '../data/differentialGuides';
import { resolveAssetUrl } from '../utils/histologyLogic';
import type { AtlasSystem, HitoNumber, OrganSlide } from '../types/atlas';

interface HitosOverviewProps {
  systems: AtlasSystem[];
  organs: OrganSlide[];
  onSelectHito: (hito: HitoNumber) => void;
  onOpenComparator: (hito?: HitoNumber | 'all') => void;
  onOpenOrgan: (organ: OrganSlide) => void;
}

export function HitosOverview({
  systems,
  organs,
  onSelectHito,
  onOpenComparator,
  onOpenOrgan,
}: HitosOverviewProps) {
  const [guideOpen, setGuideOpen] = useState<boolean>(true);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Cabecera editorial sobria */}
      <section className="flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-7 dark:border-slate-800 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400">
            Auxiliaturas de Histología · Hitos 2 al 5 · Ross 9.ª &amp; Gartner 5.ª
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Atlas Práctico de Microscopía Virtual
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenComparator('all')}
            data-testid="open-comparator-btn"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <ArrowRightLeft className="h-4 w-4 shrink-0" />
            <span>Trampas de examen</span>
          </button>

          <button
            type="button"
            onClick={() => setGuideOpen((v) => !v)}
            aria-expanded={guideOpen}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <span>{guideOpen ? 'Ocultar guía' : 'Guía de uso'}</span>
            {guideOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </section>

      {/* Guía completa de inicio (integrada en la página, sin popups invasivos) */}
      {guideOpen && (
        <section
          aria-label="Guía rápida para estudiar con este atlas"
          data-testid="student-onboarding-guide"
          className="mt-7 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-base font-bold text-slate-950 dark:text-white">
                Cómo funciona este Atlas y cómo estudiar cada placa sin confundirte
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Método práctico pensado desde la auxiliatura: primero ubica el órgano completo en 4x, luego confirma su epitelio en 40x y verifica con qué órgano suele confundirse.
              </p>
            </div>
            <span className="font-mono-tabular text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Zoom hasta 8.0× · Micro-cuadrícula 128×80
            </span>
          </div>

          <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-blue-600">
                <Layers className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-950 dark:text-white">
                  1. Navega por Hito y orden anatómico
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Recorre cada sistema de forma ordenada (como el tubo digestivo de labio a conducto anal o el urinario de riñón a uretra).
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                <MousePointerClick className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-950 dark:text-white">
                  2. Panel izquierdo y barra inferior
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  A la izquierda lees cada estructura y su contorno amarillo al ras del epitelio; abajo cambias entre 4x, 10x, 40x, zoom hasta 8×, cuadrícula y modo repaso.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400 text-slate-950">
                <BookOpen className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-950 dark:text-white">
                  3. Usa «No confundir» y láminas de libro
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Cada placa trae su pestaña «No confundir» (ej. Vejiga vs. Esófago o Uréter vs. Uretra) para saltar de una lámina a otra y fijar las diferencias.
                </p>
              </div>
            </li>
          </ol>

          {/* Accesos rápidos a las 4 trampas más preguntadas */}
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Duelos clásicos que más confunden en examen práctico:
              </p>
              <button
                type="button"
                onClick={() => onOpenComparator('all')}
                className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
              >
                Ver los {FEATURED_EXAM_TRAPS.length} duelos completos →
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURED_EXAM_TRAPS.slice(0, 4).map((trap) => {
                const organA = organs.find((o) => o.id === trap.organAId);
                return (
                  <button
                    key={trap.id}
                    type="button"
                    onClick={() => (organA ? onOpenOrgan(organA) : onOpenComparator(trap.hito))}
                    className="group rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-2.5 text-left transition-colors hover:border-blue-500/60 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-blue-500/50 dark:hover:bg-blue-950/30"
                  >
                    <span className="font-mono-tabular block text-[10px] font-semibold uppercase tracking-[0.08em] text-blue-700 dark:text-blue-400">
                      Hito {trap.hito}
                    </span>
                    <span className="mt-0.5 block font-display text-xs font-bold text-slate-950 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
                      {trap.title}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      {trap.quickMemoryRule}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Cuadrícula de Hitos 2–5 */}
      <section
        aria-label="Hitos de estudio"
        className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {ATLAS_HITOS.map((hito) => {
          const hitoSystems = systems.filter((s) => s.hito === hito.number);
          const hitoOrgans = organs.filter((o) => o.hito === hito.number);
          const bookPlateCount = hitoOrgans.reduce(
            (sum, o) => sum + (o.bookPlates?.length ?? 0),
            0
          );

          return (
            <article
              key={hito.number}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:border-slate-300 hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-blue-700 dark:text-blue-400">
                      Bloque {hito.number}
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {hito.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {hito.subtitle}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className="font-mono-tabular block text-xl font-bold text-slate-950 dark:text-white">
                      {hitoOrgans.length}
                    </span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      {hitoOrgans.length === 1 ? 'lámina' : 'láminas'}
                    </span>
                    {bookPlateCount > 0 && (
                      <span className="font-mono-tabular mt-0.5 block text-[11px] font-medium text-blue-700 dark:text-blue-400">
                        +{bookPlateCount} de libro
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                    Sistemas y órganos incluidos
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {hitoSystems.map((sys) => {
                      const sysOrgans = hitoOrgans.filter((o) => o.systemId === sys.id);
                      return (
                        <li
                          key={sys.id}
                          className="flex items-baseline justify-between gap-3 text-sm"
                        >
                          <span className="shrink-0 font-medium text-slate-800 dark:text-slate-200">
                            {sys.name}
                          </span>
                          <span className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {sysOrgans.map((o) => o.name).join(' · ')}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {hitoOrgans.length > 0 && (
                  <div className="mt-5 flex items-center gap-2 overflow-hidden">
                    {hitoOrgans.slice(0, 6).map((organ) => (
                      <div
                        key={organ.id}
                        className="relative h-11 w-16 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
                        title={organ.name}
                      >
                        <img
                          src={resolveAssetUrl(organ.thumbnailUrl)}
                          alt={organ.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectHito(hito.number)}
                  className="inline-flex w-full items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <span>Explorar {hito.title}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      <footer className="mt-12 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Cuaderno digital de auxiliatura en Histología · Basado en Ross &amp; Pawlina 9.ª ed., Gartner 5.ª ed. y bibliotecas universitarias virtuales (Zaragoza, VCU Digital Histology, Histology Guide y FMED).
      </footer>
    </main>
  );
}
