import { useEffect, useState } from 'react';
import { ATLAS_SYSTEMS, SEED_ORGANS } from './data/atlasCurriculum';
import type { HitoNumber, OrganSlide } from './types/atlas';
import { AtlasHeader } from './components/AtlasHeader';
import { HitosOverview } from './components/HitosOverview';
import { HitoSystemsView } from './components/HitoSystemsView';
import { FullscreenMicroscope } from './components/FullscreenMicroscope';
import { DifferentialComparatorModal } from './components/DifferentialComparatorModal';

const THEME_STORAGE_KEY = 'atlas_histologia_theme';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return 'light';
}

export default function App() {
  const [activeHito, setActiveHito] = useState<HitoNumber | null>(null);
  const [activeOrgan, setActiveOrgan] = useState<OrganSlide | null>(null);
  const [comparatorHito, setComparatorHito] = useState<HitoNumber | 'all' | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <AtlasHeader
        activeHito={activeHito}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onGoHome={() => {
          setActiveOrgan(null);
          setActiveHito(null);
        }}
        onSelectHito={(hito) => {
          setActiveOrgan(null);
          setActiveHito(hito);
        }}
      />

      {activeHito === null ? (
        <HitosOverview
          systems={ATLAS_SYSTEMS}
          organs={SEED_ORGANS}
          onSelectHito={(hito) => setActiveHito(hito)}
          onOpenComparator={(hito) => setComparatorHito(hito ?? 'all')}
          onOpenOrgan={(organ) => setActiveOrgan(organ)}
        />
      ) : (
        <HitoSystemsView
          hitoNumber={activeHito}
          systems={ATLAS_SYSTEMS}
          organs={SEED_ORGANS}
          onBack={() => setActiveHito(null)}
          onOpenOrgan={(organ) => setActiveOrgan(organ)}
          onOpenComparator={(hito) => setComparatorHito(hito)}
        />
      )}

      {activeOrgan && (
        <FullscreenMicroscope
          key={activeOrgan.id}
          organ={activeOrgan}
          allOrgans={SEED_ORGANS}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onSelectOrgan={(nextOrgan) => setActiveOrgan(nextOrgan)}
          onClose={() => setActiveOrgan(null)}
        />
      )}

      {comparatorHito !== null && (
        <DifferentialComparatorModal
          organs={SEED_ORGANS}
          initialHito={comparatorHito}
          onClose={() => setComparatorHito(null)}
          onOpenOrgan={(organ) => setActiveOrgan(organ)}
        />
      )}
    </div>
  );
}
