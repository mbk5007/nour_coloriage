import { useState } from 'react';
import { BookOpen, Gift, LogOut, Palette, Pencil, Play, RotateCcw, User } from 'lucide-react';

interface Props {
  onPlay: () => void;
  onChoose: () => void;
  onPalette: () => void;
  onRewards: () => void;
  onQuit: () => void;
  onReset: () => void;
  rewardCount: number;
  completedCount: number;
  playerName: string;
  onNameChange: (name: string) => void;
}

function MenuButton({
  icon,
  label,
  onClick,
  color,
  badge,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  color: string;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative w-full max-w-xs flex items-center gap-4 px-6 py-5 rounded-3xl text-white text-2xl font-bold shadow-chunky active:translate-y-1 active:shadow-none transition-all ${color}`}
    >
      <span className="grid place-items-center w-12 h-12 rounded-2xl bg-white/25">{icon}</span>
      <span className="flex-1 text-left">{label}</span>
      {badge !== undefined && badge > 0 && (
        <span className="grid place-items-center min-w-8 h-8 px-2 rounded-full bg-white text-gray-800 text-sm font-bold">
          {badge}
        </span>
      )}
    </button>
  );
}

export function MainMenu({
  onPlay,
  onChoose,
  onPalette,
  onRewards,
  onQuit,
  onReset,
  rewardCount,
  completedCount,
  playerName,
  onNameChange,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(playerName);
  const [confirmReset, setConfirmReset] = useState(false);

  const saveName = () => {
    onNameChange(nameInput.trim());
    setEditing(false);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-10 bg-gradient-to-b from-sky-200 via-sunny-100 to-leaf-100 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-8 text-5xl animate-floaty">⭐</div>
        <div className="absolute top-20 right-10 text-5xl animate-floaty" style={{ animationDelay: '0.5s' }}>☁️</div>
        <div className="absolute bottom-24 left-12 text-5xl animate-floaty" style={{ animationDelay: '1s' }}>🌈</div>
        <div className="absolute bottom-16 right-16 text-5xl animate-floaty" style={{ animationDelay: '1.5s' }}>🍭</div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6 w-full">
        <div className="text-center">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="text-6xl animate-bounceSlow">🎨</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-berry-600 text-stroke-white drop-shadow-sm">
            Nour Coloriage
          </h1>

          {/* Player name */}
          <div className="mt-3 inline-flex items-center gap-2 bg-white/80 rounded-full px-4 py-2 shadow-chunky">
            <User size={20} className="text-grape-500" />
            {editing ? (
              <>
                <input
                  autoFocus
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && saveName()}
                  maxLength={14}
                  placeholder="Ton prénom"
                  className="bg-transparent outline-none font-bold text-gray-700 w-28 text-center text-lg"
                />
                <button onClick={saveName} className="grid place-items-center w-8 h-8 rounded-full bg-leaf-500 text-white">
                  <Pencil size={14} />
                </button>
              </>
            ) : (
              <>
                <span className="font-bold text-gray-700 text-lg">
                  {playerName ? `Salut, ${playerName} !` : 'Clique pour écrire ton prénom'}
                </span>
                <button
                  onClick={() => { setNameInput(playerName); setEditing(true); }}
                  className="grid place-items-center w-8 h-8 rounded-full bg-grape-100 text-grape-600 active:translate-y-0.5"
                  aria-label="Modifier le prénom"
                >
                  <Pencil size={14} />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full items-center">
          <MenuButton icon={<Play size={28} />} label="Jouer" onClick={onPlay} color="bg-berry-500" />
          <MenuButton icon={<BookOpen size={26} />} label="Choisir image" onClick={onChoose} color="bg-ocean-500" badge={completedCount} />
          <MenuButton icon={<Palette size={26} />} label="Palette de couleurs" onClick={onPalette} color="bg-grape-500" />
          <MenuButton icon={<Gift size={26} />} label="Récompenses" onClick={onRewards} color="bg-leaf-500" badge={rewardCount} />
          <MenuButton icon={<LogOut size={26} />} label="Quitter" onClick={onQuit} color="bg-gray-500" />
        </div>

        <button
          onClick={() => setConfirmReset(true)}
          className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 text-gray-500 text-sm font-bold shadow-chunky active:translate-y-1 mt-2"
        >
          <RotateCcw size={16} /> Remettre le jeu à zéro
        </button>
      </div>

      {confirmReset && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-6">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full text-center shadow-pop animate-pop">
            <div className="text-6xl mb-3">🤔</div>
            <h3 className="text-2xl font-bold text-berry-600 mb-2">Tout effacer ?</h3>
            <p className="text-gray-600 mb-5">
              Tu vas perdre tous tes coloriages, tes points et tes cadeaux. C'est sûr ?
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setConfirmReset(false)}
                className="px-6 py-3 rounded-full bg-leaf-500 text-white text-lg font-bold shadow-chunky active:translate-y-1"
              >
                Non, garder
              </button>
              <button
                onClick={() => { onReset(); setConfirmReset(false); }}
                className="px-6 py-3 rounded-full bg-berry-500 text-white text-lg font-bold shadow-chunky active:translate-y-1"
              >
                Oui, effacer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
