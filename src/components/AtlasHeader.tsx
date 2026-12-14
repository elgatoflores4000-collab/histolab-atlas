import { Microscope, Moon, Sun } from 'lucide-react';
import type { HitoNumber } from '../types/atlas';

interface AtlasHeaderProps {
  activeHito: HitoNumber | null;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onGoHome: () => void;
  onSelectHito: (hito: HitoNumber) => void;
}

const HITO_NUMBERS: HitoNumber[] = [2, 3, 4, 5];

export function AtlasHeader({
  activeHito,
  theme,
  onToggleTheme,
  onGoHome,
  onSelectHito,
}: AtlasHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex shrink-0 items-center gap-2.5 text-left transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-blue-600">
            <Microscope className="h-4.5 w-4.5" strokeWidth={1.9} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap font-display text-base font-bold tracking-tight text-slate-950 dark:text-white sm:text-lg">
              Atlas Histología
            </span>
            <span className="font-mono-tabular whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-400">
              Auxiliaturas
            </span>
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Navegación de hitos" className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={onGoHome}
            aria-current={activeHito === null ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 border-b-2 px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
              activeHito === null
                ? 'border-blue-600 text-slate-950 dark:border-blue-400 dark:text-white'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Inicio
          </button>
          {HITO_NUMBERS.map((num) => {
            const isActive = activeHito === num;
            return (
              <button
                key={num}
                type="button"
                onClick={() => onSelectHito(num)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 border-b-2 px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
                  isActive
                    ? 'border-blue-600 text-slate-950 dark:border-blue-400 dark:text-white'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Hito {num}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary theme toggle action (Modo Día / Modo Noche) */}
        <button
          type="button"
          onClick={onToggleTheme}
          data-testid="theme-toggle-btn"
          aria-label={theme === 'dark' ? 'Cambiar a modo día' : 'Cambiar a modo noche'}
          title={theme === 'dark' ? 'Cambiar a modo día' : 'Cambiar a modo noche'}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden sm:inline">Modo día</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-slate-700" />
              <span className="hidden sm:inline">Modo noche</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
