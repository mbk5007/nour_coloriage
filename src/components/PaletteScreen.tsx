import { ArrowLeft } from 'lucide-react';
import { PALETTE } from '@/data/palette';

interface Props {
  onBack: () => void;
}

export function PaletteScreen({ onBack }: Props) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-grape-100 to-sunny-50 flex flex-col">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur px-4 py-3 shadow-md">
        <div className="flex items-center gap-3 max-w-3xl mx-auto">
          <button
            onClick={onBack}
            className="grid place-items-center w-11 h-11 rounded-full bg-berry-500 text-white shadow-chunky active:translate-y-1"
            aria-label="Retour"
          >
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-2xl font-bold text-gray-800">Palette de couleurs</h2>
        </div>
      </header>

      <div className="flex-1 px-4 py-6 max-w-3xl mx-auto w-full">
        <p className="text-center text-gray-600 font-medium mb-4">
          Voici toutes les jolies couleurs que tu peux utiliser pour colorier !
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
          {PALETTE.map((sw) => (
            <div key={sw.color} className="bg-white rounded-3xl p-4 shadow-chunky text-center">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-2 border-4 border-white shadow-pop"
                style={{ backgroundColor: sw.color }}
              />
              <div className="text-sm font-bold text-gray-700">{sw.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
