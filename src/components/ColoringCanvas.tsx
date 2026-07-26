import { useMemo } from 'react';
import type { ColoringPage, Decoration, ShapeDef } from '@/types';

function Shape({ shape, fill, stroke = '#1F2937', sw = 2.5 }: { shape: ShapeDef; fill: string; stroke?: string; sw?: number }) {
  const common = { fill, stroke, strokeWidth: sw, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  switch (shape.kind) {
    case 'path':
      return <path d={shape.d} {...common} />;
    case 'rect':
      return <rect x={shape.x} y={shape.y} width={shape.w} height={shape.h} rx={shape.rx} {...common} />;
    case 'circle':
      return <circle cx={shape.cx} cy={shape.cy} r={shape.r} {...common} />;
    case 'ellipse':
      return <ellipse cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} {...common} />;
    case 'polygon':
      return <polygon points={shape.points} {...common} />;
  }
}

function DecorationLine({ d }: { d: Decoration }) {
  const common = { stroke: '#1F2937', strokeWidth: d.strokeWidth ?? 2.5, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (d.kind === 'line') return <line x1={d.x1} y1={d.y1} x2={d.x2} y2={d.y2} {...common} />;
  if (d.kind === 'polyline') return <polyline points={d.points} {...common} />;
  return <path d={d.d} {...common} />;
}

interface Props {
  page: ColoringPage;
  colors: Record<string, string>;
  onRegionClick: (regionId: string) => void;
  showModel?: boolean;
}

export function ColoringCanvas({ page, colors, onRegionClick, showModel = false }: Props) {
  const decorations = useMemo(() => page.decorations ?? [], [page]);

  return (
    <svg
      viewBox={page.viewBox}
      className="w-full h-full select-none"
      style={{ touchAction: 'manipulation' }}
    >
      <rect x={0} y={0} width={400} height={400} fill="#FFFFFF" />
      {page.regions.map((region) => {
        const fill = showModel ? region.modelColor : colors[region.id] ?? '#FFFFFF';
        return (
          <g
            key={region.id}
            onClick={() => !showModel && onRegionClick(region.id)}
            style={showModel ? {} : { cursor: 'pointer' }}
          >
            <Shape shape={region.shape} fill={fill} sw={2.5} />
          </g>
        );
      })}
      {decorations.map((d, i) => (
        <DecorationLine key={i} d={d} />
      ))}
    </svg>
  );
}
