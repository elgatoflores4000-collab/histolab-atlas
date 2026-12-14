import { ArrowRightLeft, Microscope } from 'lucide-react';
import { getOrganDifferentialGuide } from '../data/differentialGuides';
import type { OrganSlide } from '../types/atlas';

interface MicroscopeDifferentialTabProps {
  organ: OrganSlide;
  allOrgans: OrganSlide[];
  onSelectOrgan: (organ: OrganSlide) => void;
}

export function MicroscopeDifferentialTab({
  organ,
  allOrgans,
  onSelectOrgan,
}: MicroscopeDifferentialTabProps) {
  const guide = getOrganDifferentialGuide(organ.id);

  if (!guide) {
    return (
      <div className="p-5 text-xs text-slate-500 dark:text-slate-400">
        No hay comparativa registrada para esta placa.
      </div>
    );
  }

  return (
    <div
      data-testid="differential-guide-tab-content"
      className="clinical-scroll flex-1 space-y-5 overflow-y-auto p-5"
    >
      {/* Firma diagnóstica del órgano */}
      <section className="rounded-xl border border-blue-200/80 bg-blue-50/70 p-3.5 dark:border-blue-500/30 dark:bg-blue-950/35">
        <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-blue-800 dark:text-blue-300">
          Firma diagnóstica de {organ.name}
        </p>
        <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-900 dark:text-slate-100">
          {guide.diagnosticSignature}
        </p>
      </section>

      {/* Tríada rápida de orientación */}
      <section className="space-y-2.5 border-b border-slate-200 pb-4 text-xs dark:border-white/10">
        <div>
          <span className="font-semibold text-slate-900 dark:text-amber-300">
            Epitelio / Parénquima:{' '}
          </span>
          <span className="text-slate-700 dark:text-slate-300">
            {guide.epitheliumOrParenchyma}
          </span>
        </div>
        <div>
          <span className="font-semibold text-slate-900 dark:text-cyan-300">
            Luz / Arquitectura:{' '}
          </span>
          <span className="text-slate-700 dark:text-slate-300">
            {guide.lumenOrArchitecture}
          </span>
        </div>
        <div>
          <span className="font-semibold text-slate-900 dark:text-emerald-300">
            Pared / Estroma:{' '}
          </span>
          <span className="text-slate-700 dark:text-slate-300">{guide.wallOrStroma}</span>
        </div>
      </section>

      {/* Confusiones fatales de examen */}
      <div className="space-y-4">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-amber-700 dark:text-amber-300">
          <ArrowRightLeft className="h-3.5 w-3.5 shrink-0" />
          <span>¡No confundir en el examen con!</span>
        </div>

        {guide.confusions.map((trap) => {
          const targetOrgan = allOrgans.find((o) => o.id === trap.targetOrganId) ?? null;
          return (
            <article
              key={trap.targetOrganId}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    vs. {trap.targetName}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                    {trap.whyStudentsConfuse}
                  </p>
                </div>
                <span
                  className={`shrink-0 font-mono-tabular text-[10px] font-bold uppercase ${
                    trap.severity === 'alta'
                      ? 'text-rose-700 dark:text-rose-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {trap.severity === 'alta' ? 'Riesgo alto' : 'Riesgo medio'}
                </span>
              </div>

              <div className="mt-3 space-y-2.5 border-t border-slate-200 pt-3 dark:border-white/10">
                {trap.decisiveCriteria.map((c) => (
                  <div key={c.criterion} className="space-y-1 text-[11px] leading-relaxed">
                    <p className="font-semibold text-slate-900 dark:text-slate-200">
                      {c.criterion}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong className="text-blue-700 dark:text-blue-300">Aquí:</strong>{' '}
                      {c.thisOrgan}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      <strong className="text-emerald-700 dark:text-emerald-300">
                        {trap.targetName}:
                      </strong>{' '}
                      {c.otherOrgan}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-lg bg-amber-100/80 px-3 py-2 text-[11px] font-medium leading-relaxed text-amber-950 dark:bg-amber-500/15 dark:text-amber-100">
                {trap.examRule}
              </div>

              {targetOrgan && (
                <button
                  type="button"
                  onClick={() => onSelectOrgan(targetOrgan)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Microscope className="h-3.5 w-3.5" />
                  <span>Abrir placa: {targetOrgan.name}</span>
                </button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
