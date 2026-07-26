import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Eraser, Home, Palette, Sparkles, Star } from 'lucide-react';
import type { ColoringPage } from '@/types';
import { ColoringCanvas } from '@/components/ColoringCanvas';
import { ColorPalette } from '@/components/ColorPalette';

interface Props {
  page: ColoringPage;
  initialColors: Record<string, string>;
  onBack: () => void;
  onHome: () => void;
  onSave: (regions: Record<string, string>) => void;
  onClear: () => void;
  onAward: (pageId: string, points: number) => void;
  alreadyCompleted: boolean;
  onGoShop: () => void;
}

export function ColoringScreen({
  page,
  initialColors,
  onBack,
  onHome,
  onSave,
  onClear,
  onAward,
  alreadyCompleted,
  onGoShop,
}: Props) {
  const [colors, setColors] = useState<Record<string, string>>(initialColors);
  const [selected, setSelected] = useState('#E53935');
  const [eraser, setEraser] = useState(false);
  const [celebration, setCelebration] = useState<{ points: number } | null>(null);

  useEffect(() => {
    setColors(initialColors);
  }, [initialColors, page.id]);

  const handleRegion = (regionId: string) => {
    setColors((prev) => {
      const next = { ...prev };
      if (eraser) {
        delete next[regionId];
      } else {
        next[regionId] = selected;
      }
      return next;
    });
  };

  const filledCount = useMemo(() => Object.keys(colors).length, [colors]);
  const totalRegions = page.regions.length;
  const score = Math.round((filledCount / totalRegions) * 100);

  const handleFinish = () => {
    onSave(colors);
    if (filledCount > 0 && !alreadyCompleted) {
      const points = Math.max(10, score);
      onAward(page.id, points);
      setCelebration({ points });
    }
  };

  const handleClearAll = () => {
    setColors({});
    onClear();
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-sky-100 to-sunny-50 flex flex-col">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur px-4 py-3 shadow-md">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="grid place-items-center w-11 h-11 rounded-full bg-berry-500 text-white shadow-chunky active:translate-y-1"
            aria-label="Retour"
          >
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 flex-1 truncate">
            <span className="text-2xl">{page.emoji}</span>
            {page.title}
          </h2>
          <div className="flex items-center gap-2 bg-sunny-100 px-3 py-1.5 rounded-full">
            <Star size={18} className="text-sunny-600 fill-sunny-500" />
            <span className="font-bold text-sunny-700">{score}%</span>
          </div>
          <button
            onClick={onHome}
            className="grid place-items-center w-11 h-11 rounded-full bg-ocean-500 text-white shadow-chunky active:translate-y-1"
            aria-label="Menu"
          >
            <Home size={22} />
          </button>
        </div>
      </header>

      <div className="flex-1 px-3 py-3 max-w-4xl mx-auto w-full flex flex-col gap-3">
        <div className={`grid gap-3 ${page.photo ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {page.photo && (
            <div className="bg-white rounded-3xl p-2 shadow-chunky">
              <div className="text-center text-xs font-bold text-gray-500 mb-1">Photo</div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 border-2 border-gray-100">
                <img src={page.photo} alt={page.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          )}
          <div className="bg-white rounded-3xl p-2 shadow-chunky">
            <div className="text-center text-xs font-bold text-gray-500 mb-1">Modèle</div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-white border-2 border-gray-100">
              <ColoringCanvas page={page} colors={{}} onRegionClick={() => {}} showModel />
            </div>
          </div>
          <div className="bg-white rounded-3xl p-2 shadow-chunky">
            <div className="text-center text-xs font-bold text-gray-500 mb-1">À colorier</div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-white border-2 border-gray-100">
              <ColoringCanvas page={page} colors={colors} onRegionClick={handleRegion} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 justify-center flex-wrap">
          <button
            onClick={() => setEraser(false)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold shadow-chunky active:translate-y-1 transition-all ${
              !eraser ? 'bg-berry-500 text-white' : 'bg-white text-gray-600 border-2 border-gray-200'
            }`}
          >
            <Palette size={18} /> Pinceau
          </button>
          <button
            onClick={() => setEraser(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold shadow-chunky active:translate-y-1 transition-all ${
              eraser ? 'bg-gray-500 text-white' : 'bg-white text-gray-600 border-2 border-gray-200'
            }`}
          >
            <Eraser size={18} /> Gomme
          </button>
          <button
            onClick={handleClearAll}
            className="flex items-center gap-2 px-4 py-2 rounded-full font-bold bg-white text-berry-600 border-2 border-berry-200 shadow-chunky active:translate-y-1 transition-all"
          >
            Effacer tout
          </button>
        </div>

        <ColorPalette selected={eraser ? '' : selected} onSelect={(c) => { setSelected(c); setEraser(false); }} />

        <button
          onClick={handleFinish}
          className="mx-auto flex items-center gap-2 px-8 py-4 rounded-full bg-leaf-500 text-white text-xl font-bold shadow-chunky active:translate-y-1 transition-all"
        >
          <Check size={24} strokeWidth={3} /> Terminé !
        </button>
      </div>

      {celebration && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-6">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full text-center shadow-pop animate-pop">
            <div className="text-7xl mb-3 animate-bounceSlow">🎉</div>
            <h3 className="text-2xl font-bold text-berry-600 mb-1">Bravo !</h3>
            <p className="text-gray-600 mb-4">Tu as colorié <b>{page.title}</b> à {score}%</p>
            <div className="inline-flex flex-col items-center bg-sunny-100 rounded-3xl p-5 mb-5">
              <div className="flex items-center gap-2">
                <Sparkles className="text-sunny-500" size={28} />
                <span className="text-4xl font-bold text-sunny-700">+{celebration.points}</span>
                <Sparkles className="text-sunny-500" size={28} />
              </div>
              <span className="mt-1 font-bold text-sunny-700">points gagnés !</span>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onGoShop()}
                className="px-8 py-3 rounded-full bg-berry-500 text-white text-lg font-bold shadow-chunky active:translate-y-1 flex items-center justify-center gap-2"
              >
                <Star size={20} /> Voir la boutique
              </button>
              <button
                onClick={() => setCelebration(null)}
                className="px-8 py-3 rounded-full bg-leaf-500 text-white text-lg font-bold shadow-chunky active:translate-y-1"
              >
                Continuer à colorier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
