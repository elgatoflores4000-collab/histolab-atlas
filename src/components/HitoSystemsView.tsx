import { ArrowLeft, ArrowRightLeft, BookOpen, Microscope } from 'lucide-react';
import { ATLAS_HITOS } from '../data/atlasCurriculum';
import { resolveAssetUrl } from '../utils/histologyLogic';
import type { AtlasSystem, HitoNumber, OrganSlide } from '../types/atlas';

interface HitoSystemsViewProps {
  hitoNumber: HitoNumber;
  systems: AtlasSystem[];
  organs: OrganSlide[];
  onBack: () => void;
  onOpenOrgan: (organ: OrganSlide) => void;
  onOpenComparator: (hito: HitoNumber) => void;
}

export function HitoSystemsView({
  hitoNumber,
  systems,
  organs,
  onBack,
  onOpenOrgan,
  onOpenComparator,
}: HitoSystemsViewProps) {
  const hito = ATLAS_HITOS.find((h) => h.number === hitoNumber) ?? ATLAS_HITOS[0];
  const hitoSystems = systems.filter((s) => s.hito === hitoNumber);
  const hitoOrgans = organs.filter((o) => o.hito === hitoNumber);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a Hitos 2–5</span>
          </button>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            {hito.title} — {hito.subtitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <p className="font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400">
            {hitoOrgans.length} {hitoOrgans.length === 1 ? 'lámina interactiva' : 'láminas interactivas'} · {hitoSystems.length} sistemas
          </p>
          <button
            type="button"
            onClick={() => onOpenComparator(hitoNumber)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 dark:border-blue-500/40 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
          >
            <ArrowRightLeft className="h-3.5 w-3.5" />
            <span>Trampas del Hito {hitoNumber}</span>
          </button>
        </div>
      </div>

      {/* Acceso rápido por sistema dentro del Hito */}
      {hitoSystems.length > 1 && (
        <nav
          aria-label="Sistemas del hito"
          className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-100 pb-4 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:text-slate-300"
        >
          {hitoSystems.map((sys) => {
            const count = organs.filter((o) => o.systemId === sys.id).length;
            return (
              <a
                key={sys.id}
                href={`#sys-heading-${sys.id}`}
                className="transition-colors hover:text-blue-700 dark:hover:text-blue-400"
              >
                {sys.name}{' '}
                <span className="font-mono-tabular font-normal text-slate-400 dark:text-slate-500">
                  ({count})
                </span>
              </a>
            );
          })}
        </nav>
      )}

      <div className="mt-8 space-y-12">
        {hitoSystems.map((system) => {
          const sysOrgans = organs.filter((o) => o.systemId === system.id);
          if (sysOrgans.length === 0) return null;

          const hasGroups = sysOrgans.some((o) => Boolean(o.anatomicalGroup));
          const groupedEntries: Array<{ label: string | null; items: OrganSlide[] }> = [];
          if (hasGroups) {
            for (const organ of sysOrgans) {
              const label = organ.anatomicalGroup ?? 'Otras láminas del sistema';
              const existing = groupedEntries.find((g) => g.label === label);
              if (existing) existing.items.push(organ);
              else groupedEntries.push({ label, items: [organ] });
            }
          } else {
            groupedEntries.push({ label: null, items: sysOrgans });
          }

          return (
            <section key={system.id} aria-labelledby={`sys-heading-${system.id}`}>
              <div className="border-b border-slate-200/80 pb-3 dark:border-slate-800">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2
                    id={`sys-heading-${system.id}`}
                    className="scroll-mt-24 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white"
                  >
                    {system.name}
                  </h2>
                  <span className="font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400">
                    {sysOrgans.length} {sysOrgans.length === 1 ? 'órgano' : 'órganos'}
                  </span>
                </div>
                <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
                  {system.description}
                </p>
              </div>

              <div className="mt-5 space-y-7">
                {groupedEntries.map((group) => (
                  <div key={group.label ?? 'default'}>
                    {group.label && (
                      <div className="mb-3 flex items-baseline justify-between border-b border-slate-100 pb-1.5 dark:border-slate-800">
                        <h3 className="font-display text-xs font-bold uppercase tracking-[0.08em] text-slate-700 dark:text-slate-300">
                          {group.label}
                        </h3>
                        <span className="font-mono-tabular text-[11px] font-medium text-slate-400 dark:text-slate-500">
                          {group.items.length}{' '}
                          {group.items.length === 1 ? 'órgano' : 'órganos'}
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((organ) => {
                        const bookCount = organ.bookPlates?.length ?? 0;
                        return (
                          <article
                            key={organ.id}
                            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-[0_12px_30px_-14px_rgba(15,23,42,0.16)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                          >
                            <button
                              type="button"
                              onClick={() => onOpenOrgan(organ)}
                              className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 text-left focus-visible:outline-2 focus-visible:outline-blue-600"
                              aria-label={`Abrir microscopio de ${organ.name}`}
                            >
                              <img
                                src={resolveAssetUrl(organ.thumbnailUrl)}
                                alt={`Microfotografía de ${organ.name}`}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent px-4 py-3">
                                <span className="font-mono-tabular text-[11px] font-medium text-white/95">
                                  {organ.stain} · 4x · 10x · 40x
                                </span>
                              </div>
                            </button>

                            <div className="flex flex-1 flex-col justify-between p-5">
                              <div>
                                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                                  {organ.name}
                                </h3>
                                {organ.subtitle && (
                                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                                    {organ.subtitle}
                                  </p>
                                )}
                                {organ.sourceCitation && (
                                  <p className="mt-1.5 text-[11px] font-medium text-blue-700 dark:text-blue-400">
                                    {organ.sourceCitation}
                                  </p>
                                )}
                                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                  {organ.summary}
                                </p>

                                <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                                  <span className="font-mono-tabular font-medium text-slate-700 dark:text-slate-200">
                                    {organ.objectives['4x'].structures.length} en 4x
                                  </span>
                                  <span>·</span>
                                  <span className="font-mono-tabular font-medium text-slate-700 dark:text-slate-200">
                                    {organ.objectives['10x'].structures.length} en 10x
                                  </span>
                                  <span>·</span>
                                  <span className="font-mono-tabular font-medium text-slate-700 dark:text-slate-200">
                                    {organ.objectives['40x'].structures.length} en 40x
                                  </span>
                                  {bookCount > 0 && (
                                    <>
                                      <span>·</span>
                                      <span className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-blue-400">
                                        <BookOpen className="h-3 w-3" />
                                        {bookCount} {bookCount === 1 ? 'lámina libro' : 'láminas libro'}
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>

                              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                                <button
                                  type="button"
                                  onClick={() => onOpenOrgan(organ)}
                                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                                >
                                  <Microscope className="h-4 w-4" />
                                  <span>Abrir microscopio</span>
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
