export type ShapeDef =
  | { kind: 'path'; d: string }
  | { kind: 'rect'; x: number; y: number; w: number; h: number; rx?: number }
  | { kind: 'circle'; cx: number; cy: number; r: number }
  | { kind: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { kind: 'polygon'; points: string };

export interface Region {
  id: string;
  modelColor: string;
  shape: ShapeDef;
}

export interface Decoration {
  kind: 'path' | 'line' | 'polyline';
  d?: string;
  points?: string;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  strokeWidth?: number;
}

export interface ColoringPage {
  id: string;
  title: string;
  category: string;
  emoji: string;
  viewBox: string;
  regions: Region[];
  decorations?: Decoration[];
  photo?: string;
}

export interface EarnedReward {
  id: string;
  rewardId: string;
  icon: string;
  name: string;
  cost: number;
  date: number;
}

export interface ProgressState {
  playerName: string;
  colorings: Record<string, Record<string, string>>;
  earnedRewards: EarnedReward[];
  completed: string[];
  totalPoints: number;
  spentPoints: number;
}
