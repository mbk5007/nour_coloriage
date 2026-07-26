import { PALETTE } from '@/data/palette';
import { Check } from 'lucide-react';

interface Props {
  selected: string;
  onSelect: (color: string) => void;
}

export function ColorPalette({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2 justify-center p-3 bg-white/80 rounded-3xl shadow-chunky max-w-md mx-auto">
      {PALETTE.map((sw) => {
        const active = selected === sw.color;
        return (
          <button
            key={sw.color}
            onClick={() => onSelect(sw.color)}
            aria-label={sw.name}
            title={sw.name}
            className={`relative w-11 h-11 rounded-full border-4 transition-transform active:scale-90 ${
              active ? 'border-gray-800 scale-110 shadow-pop' : 'border-white'
            }`}
            style={{ backgroundColor: sw.color }}
          >
            {active && (
              <span className="absolute inset-0 flex items-center justify-center">
                <Check
                  size={18}
                  strokeWidth={3}
                  color={sw.color === '#FFFFFF' || sw.color === '#FDD835' ? '#212121' : '#FFFFFF'}
                />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
