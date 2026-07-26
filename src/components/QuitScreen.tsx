import { Home } from 'lucide-react';

interface Props {
  onHome: () => void;
  playerName?: string;
}

export function QuitScreen({ onHome, playerName }: Props) {
  return (
    <div className="min-h-screen w-full grid place-items-center bg-gradient-to-b from-sky-200 to-sunny-100 px-6">
      <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full text-center shadow-pop animate-pop">
        <div className="text-7xl mb-4 animate-floaty">👋</div>
        <h3 className="text-3xl font-bold text-berry-600 mb-2">
          À bientôt{playerName ? `, ${playerName}` : ''} !
        </h3>
        <p className="text-gray-600 mb-6">Merci d'avoir joué avec Nour Coloriage. Reviens vite colorier de nouvelles images !</p>
        <button
          onClick={onHome}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-berry-500 text-white text-lg font-bold shadow-chunky active:translate-y-1"
        >
          <Home size={22} /> Retour au menu
        </button>
      </div>
    </div>
  );
}
