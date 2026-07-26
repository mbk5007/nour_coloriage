import { useState } from 'react';
import { PAGES } from '@/data/pages';
import { useProgress } from '@/hooks/useProgress';
import type { ColoringPage } from '@/types';
import { MainMenu } from '@/components/MainMenu';
import { Gallery } from '@/components/Gallery';
import { ColoringScreen } from '@/components/ColoringScreen';
import { RewardsScreen } from '@/components/RewardsScreen';
import { PaletteScreen } from '@/components/PaletteScreen';
import { QuitScreen } from '@/components/QuitScreen';

type Screen = 'menu' | 'gallery' | 'coloring' | 'rewards' | 'palette' | 'quit';

export default function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [currentPage, setCurrentPage] = useState<ColoringPage | null>(null);
  const { state, saveColoring, clearColoring, awardPoints, buyReward, setPlayerName, resetAll } = useProgress();

  const startPage = (page: ColoringPage) => {
    setCurrentPage(page);
    setScreen('coloring');
  };

  return (
    <div className="font-fredoka">
      {screen === 'menu' && (
        <MainMenu
          onPlay={() => {
            const next = PAGES.find((p) => !state.completed.includes(p.id)) ?? PAGES[0];
            startPage(next);
          }}
          onChoose={() => setScreen('gallery')}
          onPalette={() => setScreen('palette')}
          onRewards={() => setScreen('rewards')}
          onQuit={() => setScreen('quit')}
          onReset={resetAll}
          rewardCount={state.earnedRewards.length}
          completedCount={state.completed.length}
          playerName={state.playerName}
          onNameChange={setPlayerName}
        />
      )}

      {screen === 'gallery' && (
        <Gallery
          onBack={() => setScreen('menu')}
          onSelect={startPage}
          completed={state.completed}
          savedColors={state.colorings}
        />
      )}

      {screen === 'coloring' && currentPage && (
        <ColoringScreen
          page={currentPage}
          initialColors={state.colorings[currentPage.id] ?? {}}
          onBack={() => setScreen('gallery')}
          onHome={() => setScreen('menu')}
          onSave={(regions) => saveColoring(currentPage.id, regions)}
          onClear={() => clearColoring(currentPage.id)}
          onAward={(pageId, points) => awardPoints(pageId, points)}
          alreadyCompleted={state.completed.includes(currentPage.id)}
          onGoShop={() => setScreen('rewards')}
        />
      )}

      {screen === 'rewards' && (
        <RewardsScreen
          onBack={() => setScreen('menu')}
          earnedRewards={state.earnedRewards}
          totalPoints={state.totalPoints}
          spentPoints={state.spentPoints}
          onBuy={buyReward}
        />
      )}

      {screen === 'palette' && <PaletteScreen onBack={() => setScreen('menu')} />}

      {screen === 'quit' && <QuitScreen onHome={() => setScreen('menu')} playerName={state.playerName} />}
    </div>
  );
}
