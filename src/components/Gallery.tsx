import { useMemo, useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { PAGES, CATEGORIES } from '@/data/pages';
import type { ColoringPage } from '@/types';
import { ColoringCanvas } from '@/components/ColoringCanvas';

interface Props {
  onBack: () => void;
  onSelect: (page: ColoringPage) => void;
  completed: string[];
  savedColors: Record<string, Record<string, string>>;
}

export function Gallery({ onBack, onSelect, completed, savedColors }: Props) {
  const [category, setCategory] = useState<string>('Toutes');

  const filtered = useMemo(
    () => (category === 'Toutes' ? PAGES : PAGES.filter((p) => p.category === category)),
    [category]
  );

  const tabs = ['Toutes', ...CATEGORIES];

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-sky-100 to-sunny-50 flex flex-col">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur px-4 py-3 shadow-md">
        <div className="flex items-center gap-3 max-w-5xl mx-auto">
          <button
            onClick={onBack}
            className="grid place-items-center w-11 h-11 rounded-full bg-berry-500 text-white shadow-chunky active:translate-y-1"
            aria-label="Retour"
          >
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-2xl font-bold text-gray-800">Choisir une image</h2>
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1 max-w-5xl mx-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setCategory(t)}
              className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                category === t ? 'bg-ocean-500 text-white shadow-chunky' : 'bg-white text-gray-600 border-2 border-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 px-4 py-4 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filtered.map((page) => {
            const isDone = completed.includes(page.id);
            const hasProgress = savedColors[page.id];
            return (
              <button
                key={page.id}
                onClick={() => onSelect(page)}
                className="group relative bg-white rounded-3xl p-3 shadow-chunky active:translate-y-1 transition-all hover:shadow-pop"
              >
                <div className="aspect-square rounded-2xl overflow-hidden bg-white border-2 border-gray-100">
                  <ColoringCanvas page={page} colors={hasProgress ?? {}} onRegionClick={() => {}} />
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-700 flex items-center gap-1">
                    <span>{page.emoji}</span>
                    {page.title}
                  </span>
                  {isDone && (
                    <span className="grid place-items-center w-6 h-6 rounded-full bg-leaf-500 text-white">
                      <Check size={14} strokeWidth={3} />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
