import type { ColoringPage, Region, Decoration, ShapeDef } from '@/types';

let _id = 0;
const nid = () => `r${++_id}`;

function p(d: string): ShapeDef {
  return { kind: 'path', d };
}
function rect(x: number, y: number, w: number, h: number, rx = 0): ShapeDef {
  return { kind: 'rect', x, y, w, h, rx };
}
function circle(cx: number, cy: number, r: number): ShapeDef {
  return { kind: 'circle', cx, cy, r };
}
function ellipse(cx: number, cy: number, rx: number, ry: number): ShapeDef {
  return { kind: 'ellipse', cx, cy, rx, ry };
}
function polygon(points: string): ShapeDef {
  return { kind: 'polygon', points };
}

const C = {
  red: '#E53935',
  orange: '#FB8C00',
  yellow: '#FDD835',
  green: '#43A047',
  ltgreen: '#C0CA33',
  teal: '#00897B',
  cyan: '#00ACC1',
  blue: '#1E88E5',
  skyblue: '#81D4FA',
  indigo: '#3949AB',
  purple: '#8E24AA',
  pink: '#EC407A',
  magenta: '#D81B60',
  brown: '#6D4C41',
  beige: '#D7B89C',
  skin: '#FFCCBC',
  gray: '#9E9E9E',
  black: '#212121',
  white: '#FFFFFF',
  ltgray: '#ECEFF1',
  darkbrown: '#4E342E',
  gold: '#FFB300',
  leafgreen: '#7CB342',
  rose: '#F48FB1',
  mint: '#A7FFEB',
  lavender: '#CE93D8',
};

const DEC = {
  eyes: (cx: number, cy: number): Decoration[] => [
    { kind: 'line', x1: cx - 18, y1: cy, x2: cx - 10, y2: cy, strokeWidth: 3 },
    { kind: 'line', x1: cx + 10, y1: cy, x2: cx + 18, y2: cy, strokeWidth: 3 },
  ],
  smile: (cx: number, cy: number, w = 30): Decoration => ({
    kind: 'path',
    d: `M ${cx - w / 2} ${cy} Q ${cx} ${cy + 22} ${cx + w / 2} ${cy}`,
    strokeWidth: 3,
  }),
  whiskers: (cx: number, cy: number): Decoration[] => [
    { kind: 'line', x1: cx - 30, y1: cy - 4, x2: cx - 60, y2: cy - 12, strokeWidth: 2 },
    { kind: 'line', x1: cx - 30, y1: cy + 4, x2: cx - 60, y2: cy + 12, strokeWidth: 2 },
    { kind: 'line', x1: cx + 30, y1: cy - 4, x2: cx + 60, y2: cy - 12, strokeWidth: 2 },
    { kind: 'line', x1: cx + 30, y1: cy + 4, x2: cx + 60, y2: cy + 12, strokeWidth: 2 },
  ],
};

/* ============================ ANIMALS ============================ */

function catPage(title: string, emoji: string, body: string, belly: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: ellipse(200, 250, 95, 85) },
    { id: nid(), modelColor: body, shape: circle(200, 140, 60) },
    { id: nid(), modelColor: body, shape: polygon('140,90 170,30 195,95') },
    { id: nid(), modelColor: body, shape: polygon('260,90 230,30 205,95') },
    { id: nid(), modelColor: body, shape: ellipse(200, 340, 40, 50) },
    { id: nid(), modelColor: belly, shape: ellipse(200, 270, 45, 55) },
    { id: nid(), modelColor: C.pink, shape: polygon('180,150 220,150 200,170') },
    { id: nid(), modelColor: C.white, shape: circle(178, 130, 12) },
    { id: nid(), modelColor: C.white, shape: circle(222, 130, 12) },
    { id: nid(), modelColor: C.black, shape: circle(178, 132, 5) },
    { id: nid(), modelColor: C.black, shape: circle(222, 132, 5) },
    { id: nid(), modelColor: body, shape: ellipse(140, 320, 28, 35) },
    { id: nid(), modelColor: body, shape: ellipse(260, 320, 28, 35) },
  ];
  return {
    id: `cat-${title}`,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [...DEC.whiskers(200, 165), DEC.smile(200, 175, 24)],
  };
}

function dogPage(title: string, emoji: string, body: string, spot: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: ellipse(200, 260, 95, 80) },
    { id: nid(), modelColor: body, shape: circle(200, 150, 55) },
    { id: nid(), modelColor: C.skin, shape: ellipse(200, 165, 35, 30) },
    { id: nid(), modelColor: body, shape: ellipse(155, 110, 30, 50) },
    { id: nid(), modelColor: body, shape: ellipse(245, 110, 30, 50) },
    { id: nid(), modelColor: spot, shape: ellipse(230, 250, 40, 35) },
    { id: nid(), modelColor: body, shape: ellipse(200, 350, 35, 25) },
    { id: nid(), modelColor: body, shape: ellipse(135, 320, 30, 35) },
    { id: nid(), modelColor: body, shape: ellipse(265, 320, 30, 35) },
    { id: nid(), modelColor: C.black, shape: circle(180, 140, 6) },
    { id: nid(), modelColor: C.black, shape: circle(220, 140, 6) },
    { id: nid(), modelColor: C.black, shape: ellipse(200, 180, 10, 7) },
  ];
  return {
    id: `dog-${title}`,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 195, 22), { kind: 'path', d: 'M 200 185 L 200 200 M 195 200 Q 200 208 205 200', strokeWidth: 2 }],
  };
}

function rabbitPage(title: string, emoji: string, body: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: ellipse(200, 270, 90, 80) },
    { id: nid(), modelColor: body, shape: circle(200, 160, 55) },
    { id: nid(), modelColor: C.pink, shape: ellipse(170, 90, 18, 50) },
    { id: nid(), modelColor: C.pink, shape: ellipse(230, 90, 18, 50) },
    { id: nid(), modelColor: body, shape: ellipse(170, 90, 12, 45) },
    { id: nid(), modelColor: body, shape: ellipse(230, 90, 12, 45) },
    { id: nid(), modelColor: C.pink, shape: polygon('185,170 215,170 200,185') },
    { id: nid(), modelColor: C.white, shape: circle(178, 150, 11) },
    { id: nid(), modelColor: C.white, shape: circle(222, 150, 11) },
    { id: nid(), modelColor: C.black, shape: circle(178, 152, 5) },
    { id: nid(), modelColor: C.black, shape: circle(222, 152, 5) },
    { id: nid(), modelColor: body, shape: ellipse(140, 330, 25, 30) },
    { id: nid(), modelColor: body, shape: ellipse(260, 330, 25, 30) },
    { id: nid(), modelColor: C.pink, shape: circle(200, 365, 18) },
  ];
  return {
    id: `rabbit-${title}`,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 195, 20), ...DEC.whiskers(200, 180)],
  };
}

function bearPage(title: string, emoji: string, body: string, snout: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: ellipse(200, 260, 95, 85) },
    { id: nid(), modelColor: body, shape: circle(200, 160, 60) },
    { id: nid(), modelColor: body, shape: circle(150, 110, 28) },
    { id: nid(), modelColor: body, shape: circle(250, 110, 28) },
    { id: nid(), modelColor: C.skin, shape: circle(150, 110, 16) },
    { id: nid(), modelColor: C.skin, shape: circle(250, 110, 16) },
    { id: nid(), modelColor: snout, shape: ellipse(200, 180, 28, 22) },
    { id: nid(), modelColor: C.black, shape: circle(200, 175, 7) },
    { id: nid(), modelColor: C.black, shape: circle(175, 145, 6) },
    { id: nid(), modelColor: C.black, shape: circle(225, 145, 6) },
    { id: nid(), modelColor: body, shape: ellipse(140, 330, 30, 35) },
    { id: nid(), modelColor: body, shape: ellipse(260, 330, 30, 35) },
  ];
  return {
    id: `bear-${title}`,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 195, 18)],
  };
}

function birdPage(title: string, emoji: string, body: string, wing: string, belly: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: ellipse(200, 230, 70, 80) },
    { id: nid(), modelColor: body, shape: circle(200, 140, 45) },
    { id: nid(), modelColor: belly, shape: ellipse(200, 250, 40, 50) },
    { id: nid(), modelColor: wing, shape: ellipse(165, 220, 25, 45) },
    { id: nid(), modelColor: wing, shape: ellipse(235, 220, 25, 45) },
    { id: nid(), modelColor: C.orange, shape: polygon('200,150 240,160 200,170') },
    { id: nid(), modelColor: C.white, shape: circle(185, 130, 10) },
    { id: nid(), modelColor: C.white, shape: circle(215, 130, 10) },
    { id: nid(), modelColor: C.black, shape: circle(185, 132, 4) },
    { id: nid(), modelColor: C.black, shape: circle(215, 132, 4) },
    { id: nid(), modelColor: C.orange, shape: ellipse(170, 320, 12, 20) },
    { id: nid(), modelColor: C.orange, shape: ellipse(230, 320, 12, 20) },
  ];
  return {
    id: `bird-${title}`,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function fishPage(title: string, emoji: string, body: string, fin: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: p('M 120 200 Q 200 120 280 200 Q 200 280 120 200 Z') },
    { id: nid(), modelColor: fin, shape: polygon('280,200 340,150 340,250') },
    { id: nid(), modelColor: fin, shape: polygon('200,140 230,100 250,150') },
    { id: nid(), modelColor: fin, shape: polygon('200,260 230,300 250,250') },
    { id: nid(), modelColor: C.white, shape: circle(250, 185, 12) },
    { id: nid(), modelColor: C.black, shape: circle(252, 187, 5) },
    { id: nid(), modelColor: C.pink, shape: p('M 130 205 Q 145 215 130 220') },
  ];
  return {
    id: `fish-${title}`,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [{ kind: 'path', d: 'M 160 200 Q 180 190 200 200 Q 220 210 240 200', strokeWidth: 2 }],
  };
}

function elephantPage(title: string, emoji: string, body: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: ellipse(200, 250, 100, 80) },
    { id: nid(), modelColor: body, shape: circle(200, 160, 65) },
    { id: nid(), modelColor: body, shape: p('M 180 200 Q 160 280 175 320 Q 200 310 210 280 L 210 200 Z') },
    { id: nid(), modelColor: C.skin, shape: circle(160, 120, 30) },
    { id: nid(), modelColor: C.skin, shape: circle(240, 120, 30) },
    { id: nid(), modelColor: C.white, shape: circle(175, 150, 10) },
    { id: nid(), modelColor: C.white, shape: circle(225, 150, 10) },
    { id: nid(), modelColor: C.black, shape: circle(175, 152, 4) },
    { id: nid(), modelColor: C.black, shape: circle(225, 152, 4) },
    { id: nid(), modelColor: body, shape: rect(120, 310, 30, 50, 8) },
    { id: nid(), modelColor: body, shape: rect(250, 310, 30, 50, 8) },
    { id: nid(), modelColor: C.white, shape: p('M 185 175 L 195 175 L 195 185 L 185 185 Z') },
  ];
  return {
    id: `elephant-${title}`,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function simpleAnimalPage(
  id: string,
  title: string,
  emoji: string,
  body: string,
  extra: { regions?: Region[]; decorations?: Decoration[] } = {}
): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: ellipse(200, 250, 95, 85) },
    { id: nid(), modelColor: body, shape: circle(200, 150, 55) },
    { id: nid(), modelColor: C.white, shape: circle(178, 140, 11) },
    { id: nid(), modelColor: C.white, shape: circle(222, 140, 11) },
    { id: nid(), modelColor: C.black, shape: circle(178, 142, 5) },
    { id: nid(), modelColor: C.black, shape: circle(222, 142, 5) },
    { id: nid(), modelColor: C.pink, shape: polygon('188,165 212,165 200,178') },
    ...(extra.regions ?? []),
  ];
  return {
    id,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 180, 20), ...(extra.decorations ?? [])],
  };
}

function butterflyPage(title: string, emoji: string, wing1: string, wing2: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.brown, shape: ellipse(200, 200, 12, 60) },
    { id: nid(), modelColor: wing1, shape: ellipse(130, 150, 60, 50) },
    { id: nid(), modelColor: wing2, shape: ellipse(270, 150, 60, 50) },
    { id: nid(), modelColor: wing1, shape: ellipse(130, 260, 50, 45) },
    { id: nid(), modelColor: wing2, shape: ellipse(270, 260, 50, 45) },
    { id: nid(), modelColor: C.black, shape: circle(200, 150, 5) },
    { id: nid(), modelColor: C.black, shape: circle(200, 170, 5) },
    { id: nid(), modelColor: C.brown, shape: p('M 195 145 Q 170 110 160 90') },
    { id: nid(), modelColor: C.brown, shape: p('M 205 145 Q 230 110 240 90') },
    { id: nid(), modelColor: C.white, shape: circle(130, 150, 15) },
    { id: nid(), modelColor: C.white, shape: circle(270, 150, 15) },
  ];
  return {
    id: `butterfly-${title}`,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

/* ============================ NATURE / SCENES ============================ */

function housePage(title: string, emoji: string, wall: string, roof: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: wall, shape: rect(120, 200, 160, 150) },
    { id: nid(), modelColor: roof, shape: polygon('100,200 200,110 300,200') },
    { id: nid(), modelColor: C.brown, shape: rect(180, 280, 40, 70) },
    { id: nid(), modelColor: C.skyblue, shape: rect(135, 220, 35, 35) },
    { id: nid(), modelColor: C.skyblue, shape: rect(230, 220, 35, 35) },
    { id: nid(), modelColor: C.gold, shape: circle(190, 315, 5) },
    { id: nid(), modelColor: C.brown, shape: rect(100, 320, 25, 30) },
    { id: nid(), modelColor: C.brown, shape: rect(275, 320, 25, 30) },
  ];
  return {
    id: `house-${title}`,
    title,
    category: 'Maisons',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [
      { kind: 'line', x1: 152, y1: 220, x2: 152, y2: 255, strokeWidth: 2 },
      { kind: 'line', x1: 135, y1: 237, x2: 170, y2: 237, strokeWidth: 2 },
      { kind: 'line', x1: 247, y1: 220, x2: 247, y2: 255, strokeWidth: 2 },
      { kind: 'line', x1: 230, y1: 237, x2: 265, y2: 237, strokeWidth: 2 },
    ],
  };
}

function treePage(title: string, emoji: string, leaves: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: leaves, shape: circle(200, 140, 70) },
    { id: nid(), modelColor: leaves, shape: circle(140, 180, 50) },
    { id: nid(), modelColor: leaves, shape: circle(260, 180, 50) },
    { id: nid(), modelColor: C.brown, shape: rect(185, 200, 30, 150) },
    { id: nid(), modelColor: C.red, shape: circle(170, 120, 8) },
    { id: nid(), modelColor: C.red, shape: circle(220, 150, 8) },
    { id: nid(), modelColor: C.red, shape: circle(200, 100, 8) },
    { id: nid(), modelColor: C.red, shape: circle(150, 160, 8) },
    { id: nid(), modelColor: C.red, shape: circle(250, 200, 8) },
  ];
  return {
    id: `tree-${title}`,
    title,
    category: 'Paysages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function flowerPage(title: string, emoji: string, petal: string, center: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: petal, shape: circle(200, 120, 30) },
    { id: nid(), modelColor: petal, shape: circle(150, 150, 30) },
    { id: nid(), modelColor: petal, shape: circle(250, 150, 30) },
    { id: nid(), modelColor: petal, shape: circle(170, 200, 30) },
    { id: nid(), modelColor: petal, shape: circle(230, 200, 30) },
    { id: nid(), modelColor: center, shape: circle(200, 165, 25) },
    { id: nid(), modelColor: C.green, shape: rect(193, 200, 14, 150) },
    { id: nid(), modelColor: C.green, shape: ellipse(160, 280, 30, 15) },
    { id: nid(), modelColor: C.green, shape: ellipse(240, 300, 30, 15) },
  ];
  return {
    id: `flower-${title}`,
    title,
    category: 'Paysages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function sunPage(title: string, emoji: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.yellow, shape: circle(200, 200, 70) },
    { id: nid(), modelColor: C.orange, shape: circle(200, 200, 50) },
    { id: nid(), modelColor: C.yellow, shape: polygon('200,80 210,120 190,120') },
    { id: nid(), modelColor: C.yellow, shape: polygon('200,320 210,280 190,280') },
    { id: nid(), modelColor: C.yellow, shape: polygon('80,200 120,210 120,190') },
    { id: nid(), modelColor: C.yellow, shape: polygon('320,200 280,210 280,190') },
    { id: nid(), modelColor: C.yellow, shape: polygon('110,110 145,125 125,145') },
    { id: nid(), modelColor: C.yellow, shape: polygon('290,290 255,275 275,255') },
    { id: nid(), modelColor: C.yellow, shape: polygon('290,110 255,125 275,145') },
    { id: nid(), modelColor: C.yellow, shape: polygon('110,290 145,275 125,255') },
  ];
  return {
    id: `sun-${title}`,
    title,
    category: 'Paysages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [...DEC.eyes(200, 190), DEC.smile(200, 215, 30)],
  };
}

function landscapePage(title: string, emoji: string, sky: string, ground: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: sky, shape: rect(0, 0, 400, 250) },
    { id: nid(), modelColor: ground, shape: rect(0, 250, 400, 150) },
    { id: nid(), modelColor: C.yellow, shape: circle(320, 80, 35) },
    { id: nid(), modelColor: C.white, shape: p('M 60 100 Q 90 80 120 100 Q 150 120 180 100') },
    { id: nid(), modelColor: C.white, shape: p('M 220 120 Q 250 100 280 120') },
    { id: nid(), modelColor: C.green, shape: circle(100, 250, 40) },
    { id: nid(), modelColor: C.green, shape: circle(100, 220, 35) },
    { id: nid(), modelColor: C.brown, shape: rect(92, 250, 16, 60) },
    { id: nid(), modelColor: C.blue, shape: p('M 200 300 Q 250 280 300 300 L 300 350 L 200 350 Z') },
    { id: nid(), modelColor: C.red, shape: circle(250, 240, 8) },
    { id: nid(), modelColor: C.red, shape: circle(270, 250, 8) },
  ];
  return {
    id: `landscape-${title}`,
    title,
    category: 'Paysages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function mountainPage(title: string, emoji: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.skyblue, shape: rect(0, 0, 400, 200) },
    { id: nid(), modelColor: C.green, shape: rect(0, 300, 400, 100) },
    { id: nid(), modelColor: C.gray, shape: polygon('0,300 150,120 300,300') },
    { id: nid(), modelColor: C.gray, shape: polygon('200,300 320,160 400,300') },
    { id: nid(), modelColor: C.white, shape: polygon('110,160 150,120 190,160 170,180 150,165 130,180') },
    { id: nid(), modelColor: C.white, shape: polygon('290,200 320,160 350,200 335,215 320,195 305,215') },
    { id: nid(), modelColor: C.yellow, shape: circle(340, 60, 25) },
    { id: nid(), modelColor: C.green, shape: circle(80, 320, 25) },
    { id: nid(), modelColor: C.green, shape: circle(140, 330, 20) },
  ];
  return {
    id: `mountain-${title}`,
    title,
    category: 'Paysages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function rainbowPage(title: string, emoji: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.red, shape: p('M 50 300 Q 200 50 350 300 L 320 300 Q 200 90 80 300 Z') },
    { id: nid(), modelColor: C.orange, shape: p('M 80 300 Q 200 90 320 300 L 295 300 Q 200 110 105 300 Z') },
    { id: nid(), modelColor: C.yellow, shape: p('M 105 300 Q 200 110 295 300 L 270 300 Q 200 130 130 300 Z') },
    { id: nid(), modelColor: C.green, shape: p('M 130 300 Q 200 130 270 300 L 245 300 Q 200 150 155 300 Z') },
    { id: nid(), modelColor: C.blue, shape: p('M 155 300 Q 200 150 245 300 L 220 300 Q 200 170 180 300 Z') },
    { id: nid(), modelColor: C.purple, shape: p('M 180 300 Q 200 170 220 300 Z') },
    { id: nid(), modelColor: C.ltgreen, shape: rect(0, 300, 400, 100) },
    { id: nid(), modelColor: C.white, shape: p('M 50 320 Q 90 300 130 320') },
    { id: nid(), modelColor: C.white, shape: p('M 270 320 Q 310 300 350 320') },
  ];
  return {
    id: `rainbow-${title}`,
    title,
    category: 'Paysages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

/* ============================ CHARACTERS ============================ */

function princessPage(title: string, emoji: string, dress: string, hair: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: dress, shape: polygon('140,400 260,400 230,250 170,250') },
    { id: nid(), modelColor: C.skin, shape: circle(200, 180, 45) },
    { id: nid(), modelColor: hair, shape: p('M 155 180 Q 155 130 200 120 Q 245 130 245 180 L 245 220 L 155 220 Z') },
    { id: nid(), modelColor: C.skin, shape: circle(200, 170, 35) },
    { id: nid(), modelColor: C.gold, shape: polygon('170,140 230,140 220,125 180,125') },
    { id: nid(), modelColor: C.gold, shape: circle(200, 130, 6) },
    { id: nid(), modelColor: C.gold, shape: circle(180, 135, 4) },
    { id: nid(), modelColor: C.gold, shape: circle(220, 135, 4) },
    { id: nid(), modelColor: C.white, shape: circle(185, 175, 8) },
    { id: nid(), modelColor: C.white, shape: circle(215, 175, 8) },
    { id: nid(), modelColor: C.black, shape: circle(185, 177, 4) },
    { id: nid(), modelColor: C.black, shape: circle(215, 177, 4) },
    { id: nid(), modelColor: C.pink, shape: circle(200, 195, 5) },
    { id: nid(), modelColor: C.skin, shape: circle(160, 280, 18) },
    { id: nid(), modelColor: C.skin, shape: circle(240, 280, 18) },
  ];
  return {
    id: `princess-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 200, 16)],
  };
}

function robotPage(title: string, emoji: string, body: string, accent: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: rect(140, 160, 120, 140, 12) },
    { id: nid(), modelColor: body, shape: rect(160, 100, 80, 60, 10) },
    { id: nid(), modelColor: accent, shape: circle(180, 130, 12) },
    { id: nid(), modelColor: accent, shape: circle(220, 130, 12) },
    { id: nid(), modelColor: C.black, shape: circle(180, 130, 5) },
    { id: nid(), modelColor: C.black, shape: circle(220, 130, 5) },
    { id: nid(), modelColor: accent, shape: rect(170, 240, 60, 20, 4) },
    { id: nid(), modelColor: C.yellow, shape: circle(200, 250, 6) },
    { id: nid(), modelColor: C.yellow, shape: circle(180, 250, 6) },
    { id: nid(), modelColor: C.yellow, shape: circle(220, 250, 6) },
    { id: nid(), modelColor: body, shape: rect(110, 180, 25, 90, 8) },
    { id: nid(), modelColor: body, shape: rect(265, 180, 25, 90, 8) },
    { id: nid(), modelColor: body, shape: rect(160, 300, 25, 60, 8) },
    { id: nid(), modelColor: body, shape: rect(215, 300, 25, 60, 8) },
    { id: nid(), modelColor: accent, shape: circle(200, 90, 8) },
    { id: nid(), modelColor: accent, shape: rect(190, 60, 20, 30) },
  ];
  return {
    id: `robot-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [{ kind: 'line', x1: 160, y1: 90, x2: 240, y2: 90, strokeWidth: 3 }],
  };
}

function clownPage(title: string, emoji: string, suit: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: suit, shape: polygon('130,400 270,400 240,250 160,250') },
    { id: nid(), modelColor: C.skin, shape: circle(200, 170, 55) },
    { id: nid(), modelColor: C.red, shape: circle(200, 195, 18) },
    { id: nid(), modelColor: C.white, shape: circle(175, 160, 15) },
    { id: nid(), modelColor: C.white, shape: circle(225, 160, 15) },
    { id: nid(), modelColor: C.blue, shape: circle(175, 160, 7) },
    { id: nid(), modelColor: C.blue, shape: circle(225, 160, 7) },
    { id: nid(), modelColor: C.red, shape: polygon('150,100 250,100 230,70 170,70') },
    { id: nid(), modelColor: C.red, shape: circle(150, 100, 20) },
    { id: nid(), modelColor: C.red, shape: circle(250, 100, 20) },
    { id: nid(), modelColor: C.green, shape: circle(160, 260, 18) },
    { id: nid(), modelColor: C.yellow, shape: circle(240, 260, 18) },
    { id: nid(), modelColor: C.skin, shape: circle(150, 300, 18) },
    { id: nid(), modelColor: C.skin, shape: circle(250, 300, 18) },
  ];
  return {
    id: `clown-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [{ kind: 'path', d: 'M 175 215 Q 200 235 225 215', strokeWidth: 3 }],
  };
}

function knightPage(title: string, emoji: string, armor: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: armor, shape: rect(150, 200, 100, 150, 10) },
    { id: nid(), modelColor: armor, shape: rect(165, 120, 70, 80, 10) },
    { id: nid(), modelColor: C.gray, shape: rect(175, 140, 50, 40, 6) },
    { id: nid(), modelColor: C.black, shape: circle(190, 155, 5) },
    { id: nid(), modelColor: C.black, shape: circle(210, 155, 5) },
    { id: nid(), modelColor: C.red, shape: polygon('150,200 250,200 240,180 160,180') },
    { id: nid(), modelColor: C.gray, shape: rect(135, 220, 20, 100, 6) },
    { id: nid(), modelColor: C.gray, shape: rect(245, 220, 20, 100, 6) },
    { id: nid(), modelColor: C.gray, shape: rect(170, 350, 25, 40, 6) },
    { id: nid(), modelColor: C.gray, shape: rect(205, 350, 25, 40, 6) },
    { id: nid(), modelColor: C.gold, shape: circle(200, 230, 15) },
    { id: nid(), modelColor: C.gray, shape: rect(270, 150, 12, 120) },
    { id: nid(), modelColor: C.gray, shape: polygon('270,150 282,150 290,130 262,130') },
  ];
  return {
    id: `knight-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [{ kind: 'line', x1: 193, y1: 230, x2: 207, y2: 230, strokeWidth: 2 }, { kind: 'line', x1: 200, y1: 223, x2: 200, y2: 237, strokeWidth: 2 }],
  };
}

function astronautPage(title: string, emoji: string, suit: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: suit, shape: rect(140, 200, 120, 150, 20) },
    { id: nid(), modelColor: C.white, shape: circle(200, 140, 55) },
    { id: nid(), modelColor: C.skyblue, shape: circle(200, 140, 40) },
    { id: nid(), modelColor: C.white, shape: circle(185, 130, 8) },
    { id: nid(), modelColor: C.white, shape: circle(215, 130, 8) },
    { id: nid(), modelColor: C.black, shape: circle(185, 132, 4) },
    { id: nid(), modelColor: C.black, shape: circle(215, 132, 4) },
    { id: nid(), modelColor: C.red, shape: circle(200, 270, 25) },
    { id: nid(), modelColor: suit, shape: rect(110, 220, 25, 80, 10) },
    { id: nid(), modelColor: suit, shape: rect(265, 220, 25, 80, 10) },
    { id: nid(), modelColor: suit, shape: rect(160, 350, 30, 40, 8) },
    { id: nid(), modelColor: suit, shape: rect(210, 350, 30, 40, 8) },
  ];
  return {
    id: `astronaut-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 155, 14)],
  };
}

function wizardPage(title: string, emoji: string, robe: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: robe, shape: polygon('120,400 280,400 240,200 160,200') },
    { id: nid(), modelColor: C.skin, shape: circle(200, 160, 40) },
    { id: nid(), modelColor: C.brown, shape: p('M 165 160 Q 165 120 200 115 Q 235 120 235 160 L 235 185 L 165 185 Z') },
    { id: nid(), modelColor: C.skin, shape: circle(200, 150, 30) },
    { id: nid(), modelColor: C.white, shape: circle(185, 145, 7) },
    { id: nid(), modelColor: C.white, shape: circle(215, 145, 7) },
    { id: nid(), modelColor: C.black, shape: circle(185, 147, 3) },
    { id: nid(), modelColor: C.black, shape: circle(215, 147, 3) },
    { id: nid(), modelColor: C.blue, shape: polygon('160,120 240,120 220,40 180,40') },
    { id: nid(), modelColor: C.yellow, shape: circle(200, 35, 8) },
    { id: nid(), modelColor: C.yellow, shape: circle(200, 180, 12) },
    { id: nid(), modelColor: C.brown, shape: rect(180, 280, 8, 100) },
  ];
  return {
    id: `wizard-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [{ kind: 'path', d: 'M 200 50 L 200 90 M 185 70 L 215 70', strokeWidth: 2 }],
  };
}

function fairyPage(title: string, emoji: string, dress: string, wings: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: dress, shape: polygon('160,400 240,400 220,240 180,240') },
    { id: nid(), modelColor: C.skin, shape: circle(200, 180, 40) },
    { id: nid(), modelColor: C.yellow, shape: p('M 165 180 Q 160 130 200 120 Q 240 130 235 180 L 235 210 L 165 210 Z') },
    { id: nid(), modelColor: C.skin, shape: circle(200, 170, 30) },
    { id: nid(), modelColor: wings, shape: ellipse(140, 230, 40, 60) },
    { id: nid(), modelColor: wings, shape: ellipse(260, 230, 40, 60) },
    { id: nid(), modelColor: C.white, shape: circle(188, 165, 7) },
    { id: nid(), modelColor: C.white, shape: circle(212, 165, 7) },
    { id: nid(), modelColor: C.black, shape: circle(188, 167, 3) },
    { id: nid(), modelColor: C.black, shape: circle(212, 167, 3) },
    { id: nid(), modelColor: C.pink, shape: circle(200, 185, 4) },
    { id: nid(), modelColor: C.gold, shape: circle(200, 110, 10) },
  ];
  return {
    id: `fairy-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 190, 12)],
  };
}

function piratePage(title: string, emoji: string, suit: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: suit, shape: rect(150, 220, 100, 150, 10) },
    { id: nid(), modelColor: C.skin, shape: circle(200, 160, 45) },
    { id: nid(), modelColor: C.red, shape: polygon('150,130 250,130 230,90 170,90') },
    { id: nid(), modelColor: C.black, shape: polygon('170,90 230,90 220,70 180,70') },
    { id: nid(), modelColor: C.white, shape: circle(185, 150, 9) },
    { id: nid(), modelColor: C.white, shape: circle(215, 150, 9) },
    { id: nid(), modelColor: C.black, shape: circle(185, 152, 4) },
    { id: nid(), modelColor: C.black, shape: polygon('200,155 220,160 200,165') },
    { id: nid(), modelColor: C.black, shape: p('M 175 175 Q 200 185 225 175 L 225 195 L 175 195 Z') },
    { id: nid(), modelColor: C.gold, shape: circle(200, 240, 12) },
    { id: nid(), modelColor: C.skin, shape: circle(145, 270, 18) },
    { id: nid(), modelColor: C.skin, shape: circle(255, 270, 18) },
  ];
  return {
    id: `pirate-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [{ kind: 'path', d: 'M 195 150 L 205 150 M 200 145 L 200 155', strokeWidth: 2 }],
  };
}

function superheroPage(title: string, emoji: string, suit: string, cape: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: cape, shape: polygon('160,200 240,200 270,400 130,400') },
    { id: nid(), modelColor: suit, shape: rect(150, 200, 100, 150, 10) },
    { id: nid(), modelColor: C.skin, shape: circle(200, 150, 40) },
    { id: nid(), modelColor: suit, shape: polygon('165,115 235,115 220,85 180,85') },
    { id: nid(), modelColor: C.white, shape: circle(185, 145, 8) },
    { id: nid(), modelColor: C.white, shape: circle(215, 145, 8) },
    { id: nid(), modelColor: C.black, shape: circle(185, 147, 4) },
    { id: nid(), modelColor: C.black, shape: circle(215, 147, 4) },
    { id: nid(), modelColor: C.yellow, shape: polygon('180,220 220,220 200,260') },
    { id: nid(), modelColor: C.yellow, shape: circle(200, 240, 8) },
    { id: nid(), modelColor: suit, shape: rect(120, 220, 25, 80, 8) },
    { id: nid(), modelColor: suit, shape: rect(255, 220, 25, 80, 8) },
  ];
  return {
    id: `hero-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 170, 14)],
  };
}

/* ============================ HEROES / SPECIAL CHARACTERS ============================ */

function stitchPage(title: string, emoji: string, body: string = C.cyan): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: ellipse(200, 250, 100, 90) },
    { id: nid(), modelColor: body, shape: circle(200, 150, 65) },
    { id: nid(), modelColor: body, shape: ellipse(150, 100, 30, 45) },
    { id: nid(), modelColor: body, shape: ellipse(250, 100, 30, 45) },
    { id: nid(), modelColor: C.pink, shape: ellipse(150, 105, 16, 28) },
    { id: nid(), modelColor: C.pink, shape: ellipse(250, 105, 16, 28) },
    { id: nid(), modelColor: C.white, shape: ellipse(180, 140, 22, 26) },
    { id: nid(), modelColor: C.white, shape: ellipse(220, 140, 22, 26) },
    { id: nid(), modelColor: C.black, shape: circle(178, 145, 8) },
    { id: nid(), modelColor: C.black, shape: circle(222, 145, 8) },
    { id: nid(), modelColor: C.black, shape: ellipse(200, 175, 8, 10) },
    { id: nid(), modelColor: C.white, shape: ellipse(200, 180, 30, 12) },
    { id: nid(), modelColor: body, shape: ellipse(140, 330, 28, 35) },
    { id: nid(), modelColor: body, shape: ellipse(260, 330, 28, 35) },
  ];
  return {
    id: `stitch-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 188, 22)],
  };
}

function spidermanPage(title: string, emoji: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.red, shape: circle(200, 170, 70) },
    { id: nid(), modelColor: C.red, shape: polygon('150,200 250,200 260,400 140,400') },
    { id: nid(), modelColor: C.red, shape: ellipse(150, 110, 22, 30) },
    { id: nid(), modelColor: C.red, shape: ellipse(250, 110, 22, 30) },
    { id: nid(), modelColor: C.black, shape: polygon('160,140 240,140 220,100 180,100') },
    { id: nid(), modelColor: C.white, shape: ellipse(180, 150, 18, 22) },
    { id: nid(), modelColor: C.white, shape: ellipse(220, 150, 18, 22) },
    { id: nid(), modelColor: C.black, shape: ellipse(180, 152, 10, 14) },
    { id: nid(), modelColor: C.black, shape: ellipse(220, 152, 10, 14) },
    { id: nid(), modelColor: C.black, shape: p('M 200 100 L 200 200 M 160 150 L 240 150') },
    { id: nid(), modelColor: C.blue, shape: polygon('190,200 210,200 215,400 185,400') },
    { id: nid(), modelColor: C.red, shape: rect(130, 210, 30, 100, 10) },
    { id: nid(), modelColor: C.red, shape: rect(240, 210, 30, 100, 10) },
  ];
  return {
    id: `spiderman-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [
      { kind: 'path', d: 'M 170 130 L 190 135 M 210 135 L 230 130', strokeWidth: 2 },
      { kind: 'path', d: 'M 170 170 L 190 165 M 210 165 L 230 170', strokeWidth: 2 },
    ],
  };
}

function supermanPage(title: string, emoji: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.blue, shape: polygon('150,200 250,200 270,400 130,400') },
    { id: nid(), modelColor: C.red, shape: polygon('160,200 240,200 250,130 150,130') },
    { id: nid(), modelColor: C.skin, shape: circle(200, 130, 45) },
    { id: nid(), modelColor: C.black, shape: polygon('160,95 240,95 230,60 170,60') },
    { id: nid(), modelColor: C.yellow, shape: polygon('185,230 215,230 215,260 230,260 200,290 170,260 185,260') },
    { id: nid(), modelColor: C.red, shape: polygon('140,200 160,200 150,400 120,400') },
    { id: nid(), modelColor: C.red, shape: polygon('240,200 260,200 280,400 250,400') },
    { id: nid(), modelColor: C.blue, shape: rect(170, 300, 25, 90, 8) },
    { id: nid(), modelColor: C.blue, shape: rect(205, 300, 25, 90, 8) },
    { id: nid(), modelColor: C.skin, shape: circle(155, 250, 18) },
    { id: nid(), modelColor: C.skin, shape: circle(245, 250, 18) },
    { id: nid(), modelColor: C.white, shape: circle(185, 120, 8) },
    { id: nid(), modelColor: C.white, shape: circle(215, 120, 8) },
    { id: nid(), modelColor: C.black, shape: circle(185, 122, 4) },
    { id: nid(), modelColor: C.black, shape: circle(215, 122, 4) },
  ];
  return {
    id: `superman-${title}`,
    title,
    category: 'Personnages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 145, 16)],
  };
}

function whalePage(title: string, emoji: string, body: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: p('M 80 220 Q 80 150 200 150 Q 340 150 340 220 Q 340 280 250 280 L 150 280 Q 80 280 80 220 Z') },
    { id: nid(), modelColor: body, shape: polygon('340,220 390,180 390,260') },
    { id: nid(), modelColor: body, shape: polygon('200,150 220,110 240,150') },
    { id: nid(), modelColor: C.white, shape: circle(280, 190, 14) },
    { id: nid(), modelColor: C.black, shape: circle(283, 193, 6) },
    { id: nid(), modelColor: C.white, shape: p('M 150 280 Q 160 310 180 300 Q 200 320 210 295') },
    { id: nid(), modelColor: C.skyblue, shape: p('M 100 150 Q 120 130 140 150 Q 130 140 120 155') },
    { id: nid(), modelColor: C.skyblue, shape: circle(90, 120, 8) },
    { id: nid(), modelColor: C.skyblue, shape: circle(110, 100, 6) },
  ];
  return {
    id: `whale-${title}`,
    title,
    category: 'Animaux',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(285, 210, 14)],
  };
}

function cupcakePage(title: string, emoji: string, cake: string, frosting: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: cake, shape: polygon('140,250 260,250 240,360 160,360') },
    { id: nid(), modelColor: frosting, shape: p('M 130 250 Q 150 180 200 180 Q 250 180 270 250 Z') },
    { id: nid(), modelColor: C.pink, shape: circle(200, 170, 18) },
    { id: nid(), modelColor: C.red, shape: circle(200, 155, 10) },
    { id: nid(), modelColor: C.brown, shape: rect(196, 130, 8, 30) },
    { id: nid(), modelColor: C.gold, shape: rect(140, 260, 120, 12) },
    { id: nid(), modelColor: C.gold, shape: circle(160, 266, 5) },
    { id: nid(), modelColor: C.gold, shape: circle(200, 266, 5) },
    { id: nid(), modelColor: C.gold, shape: circle(240, 266, 5) },
  ];
  return {
    id: `cupcake-${title}`,
    title,
    category: 'Gourmandises',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [{ kind: 'path', d: 'M 150 250 L 160 270 M 250 250 L 240 270', strokeWidth: 2 }],
  };
}

function donutPage(title: string, emoji: string, glaze: string, sprinkle1: string, sprinkle2: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.gold, shape: p('M 100 200 Q 100 100 200 100 Q 300 100 300 200 Q 300 300 200 300 Q 100 300 100 200 Z M 160 200 Q 160 160 200 160 Q 240 160 240 200 Q 240 240 200 240 Q 160 240 160 200 Z') },
    { id: nid(), modelColor: glaze, shape: p('M 110 200 Q 110 110 200 110 Q 290 110 290 200 Q 290 290 200 290 Q 110 290 110 200 Z M 165 200 Q 165 165 200 165 Q 235 165 235 200 Q 235 235 200 235 Q 165 235 165 200 Z') },
    { id: nid(), modelColor: sprinkle1, shape: rect(130, 150, 14, 5, 2) },
    { id: nid(), modelColor: sprinkle2, shape: rect(250, 160, 14, 5, 2) },
    { id: nid(), modelColor: sprinkle1, shape: rect(140, 240, 14, 5, 2) },
    { id: nid(), modelColor: sprinkle2, shape: rect(240, 250, 14, 5, 2) },
    { id: nid(), modelColor: sprinkle1, shape: rect(180, 125, 5, 14, 2) },
    { id: nid(), modelColor: sprinkle2, shape: rect(220, 275, 5, 14, 2) },
  ];
  return {
    id: `donut-${title}`,
    title,
    category: 'Gourmandises',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function oceanPage(title: string, emoji: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.skyblue, shape: rect(0, 0, 400, 250) },
    { id: nid(), modelColor: C.blue, shape: p('M 0 250 Q 100 230 200 250 Q 300 270 400 250 L 400 400 L 0 400 Z') },
    { id: nid(), modelColor: C.yellow, shape: circle(320, 70, 30) },
    { id: nid(), modelColor: C.white, shape: p('M 60 80 Q 90 60 120 80 Q 150 100 180 80') },
    { id: nid(), modelColor: C.white, shape: p('M 220 100 Q 250 80 280 100') },
    { id: nid(), modelColor: C.orange, shape: p('M 120 280 Q 120 240 160 240 Q 200 240 200 280 Q 200 240 240 240 Q 280 240 280 280 Z') },
    { id: nid(), modelColor: C.orange, shape: circle(160, 280, 18) },
    { id: nid(), modelColor: C.orange, shape: circle(240, 280, 18) },
    { id: nid(), modelColor: C.black, shape: circle(155, 278, 3) },
    { id: nid(), modelColor: C.black, shape: circle(245, 278, 3) },
    { id: nid(), modelColor: C.green, shape: circle(80, 380, 30) },
    { id: nid(), modelColor: C.green, shape: circle(320, 380, 30) },
  ];
  return {
    id: `ocean-${title}`,
    title,
    category: 'Paysages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 290, 16)],
  };
}

function forestPage(title: string, emoji: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.skyblue, shape: rect(0, 0, 400, 200) },
    { id: nid(), modelColor: C.ltgreen, shape: rect(0, 300, 400, 100) },
    { id: nid(), modelColor: C.green, shape: polygon('100,300 140,180 180,300') },
    { id: nid(), modelColor: C.green, shape: polygon('200,300 250,150 300,300') },
    { id: nid(), modelColor: C.green, shape: polygon('40,300 70,200 100,300') },
    { id: nid(), modelColor: C.green, shape: polygon('310,300 340,200 370,300') },
    { id: nid(), modelColor: C.brown, shape: rect(135, 300, 10, 50) },
    { id: nid(), modelColor: C.brown, shape: rect(245, 300, 10, 50) },
    { id: nid(), modelColor: C.brown, shape: rect(65, 300, 8, 40) },
    { id: nid(), modelColor: C.brown, shape: rect(335, 300, 8, 40) },
    { id: nid(), modelColor: C.yellow, shape: circle(340, 60, 25) },
    { id: nid(), modelColor: C.red, shape: circle(150, 320, 6) },
    { id: nid(), modelColor: C.red, shape: circle(260, 320, 6) },
  ];
  return {
    id: `forest-${title}`,
    title,
    category: 'Paysages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function farmPage(title: string, emoji: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: C.skyblue, shape: rect(0, 0, 400, 250) },
    { id: nid(), modelColor: C.ltgreen, shape: rect(0, 250, 400, 150) },
    { id: nid(), modelColor: C.red, shape: rect(150, 200, 100, 100) },
    { id: nid(), modelColor: C.red, shape: polygon('140,200 200,150 260,200') },
    { id: nid(), modelColor: C.white, shape: rect(170, 230, 25, 25) },
    { id: nid(), modelColor: C.white, shape: rect(205, 230, 25, 25) },
    { id: nid(), modelColor: C.brown, shape: rect(185, 250, 30, 50) },
    { id: nid(), modelColor: C.yellow, shape: circle(340, 70, 28) },
    { id: nid(), modelColor: C.white, shape: p('M 60 100 Q 90 80 120 100') },
    { id: nid(), modelColor: C.brown, shape: circle(80, 300, 25) },
    { id: nid(), modelColor: C.pink, shape: circle(80, 295, 15) },
    { id: nid(), modelColor: C.white, shape: circle(320, 310, 20) },
    { id: nid(), modelColor: C.white, shape: circle(300, 310, 12) },
    { id: nid(), modelColor: C.white, shape: circle(340, 310, 12) },
  ];
  return {
    id: `farm-${title}`,
    title,
    category: 'Paysages',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

/* ============================ FOOD / OBJECTS ============================ */

function iceCreamPage(title: string, emoji: string, f1: string, f2: string, f3: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: f1, shape: circle(200, 140, 40) },
    { id: nid(), modelColor: f2, shape: circle(170, 180, 35) },
    { id: nid(), modelColor: f3, shape: circle(230, 180, 35) },
    { id: nid(), modelColor: C.gold, shape: polygon('150,200 250,200 200,360') },
    { id: nid(), modelColor: C.brown, shape: p('M 165 220 L 175 240 L 185 220 L 195 240 L 205 220 L 215 240 L 225 220 L 235 240') },
    { id: nid(), modelColor: C.red, shape: circle(200, 100, 10) },
    { id: nid(), modelColor: C.brown, shape: rect(196, 80, 8, 25) },
  ];
  return {
    id: `icecream-${title}`,
    title,
    category: 'Gourmandises',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function cakePage(title: string, emoji: string, layer1: string, layer2: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: layer1, shape: rect(100, 250, 200, 100, 8) },
    { id: nid(), modelColor: layer2, shape: rect(130, 180, 140, 80, 8) },
    { id: nid(), modelColor: C.pink, shape: rect(100, 240, 200, 20) },
    { id: nid(), modelColor: C.pink, shape: rect(130, 170, 140, 15) },
    { id: nid(), modelColor: C.red, shape: circle(160, 160, 12) },
    { id: nid(), modelColor: C.red, shape: circle(200, 155, 12) },
    { id: nid(), modelColor: C.red, shape: circle(240, 160, 12) },
    { id: nid(), modelColor: C.yellow, shape: rect(196, 110, 8, 45) },
    { id: nid(), modelColor: C.orange, shape: ellipse(200, 105, 8, 14) },
  ];
  return {
    id: `cake-${title}`,
    title,
    category: 'Gourmandises',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function candyPage(title: string, emoji: string, c1: string, c2: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: c1, shape: ellipse(200, 200, 70, 40) },
    { id: nid(), modelColor: c2, shape: polygon('130,200 80,160 80,240') },
    { id: nid(), modelColor: c2, shape: polygon('270,200 320,160 320,240') },
    { id: nid(), modelColor: c1, shape: circle(85, 200, 18) },
    { id: nid(), modelColor: c1, shape: circle(315, 200, 18) },
    { id: nid(), modelColor: C.white, shape: p('M 170 190 Q 200 210 230 190') },
    { id: nid(), modelColor: C.white, shape: p('M 170 210 Q 200 190 230 210') },
  ];
  return {
    id: `candy-${title}`,
    title,
    category: 'Gourmandises',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function carPage(title: string, emoji: string, body: string, roof: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: p('M 60 280 L 90 230 L 280 230 L 320 280 L 360 280 L 360 310 L 40 310 L 40 280 Z') },
    { id: nid(), modelColor: roof, shape: p('M 110 230 L 140 180 L 240 180 L 270 230 Z') },
    { id: nid(), modelColor: C.skyblue, shape: rect(145, 195, 45, 35, 5) },
    { id: nid(), modelColor: C.skyblue, shape: rect(200, 195, 45, 35, 5) },
    { id: nid(), modelColor: C.black, shape: circle(120, 310, 30) },
    { id: nid(), modelColor: C.black, shape: circle(280, 310, 30) },
    { id: nid(), modelColor: C.gray, shape: circle(120, 310, 14) },
    { id: nid(), modelColor: C.gray, shape: circle(280, 310, 14) },
    { id: nid(), modelColor: C.yellow, shape: circle(350, 285, 8) },
    { id: nid(), modelColor: C.red, shape: circle(50, 285, 8) },
  ];
  return {
    id: `car-${title}`,
    title,
    category: 'Véhicules',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function rocketPage(title: string, emoji: string, body: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: p('M 200 60 Q 240 120 240 200 L 240 300 L 160 300 L 160 200 Q 160 120 200 60 Z') },
    { id: nid(), modelColor: C.red, shape: polygon('160,260 120,320 160,320') },
    { id: nid(), modelColor: C.red, shape: polygon('240,260 280,320 240,320') },
    { id: nid(), modelColor: C.skyblue, shape: circle(200, 160, 22) },
    { id: nid(), modelColor: body, shape: polygon('170,300 230,300 220,340 180,340') },
    { id: nid(), modelColor: C.orange, shape: polygon('185,340 215,340 210,380 190,380') },
    { id: nid(), modelColor: C.yellow, shape: polygon('190,380 210,380 200,400') },
  ];
  return {
    id: `rocket-${title}`,
    title,
    category: 'Véhicules',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function trainPage(title: string, emoji: string, body: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: rect(80, 220, 180, 100, 10) },
    { id: nid(), modelColor: C.black, shape: circle(120, 330, 25) },
    { id: nid(), modelColor: C.black, shape: circle(220, 330, 25) },
    { id: nid(), modelColor: C.skyblue, shape: rect(100, 240, 50, 40, 5) },
    { id: nid(), modelColor: C.skyblue, shape: rect(170, 240, 50, 40, 5) },
    { id: nid(), modelColor: C.gray, shape: rect(240, 180, 30, 60) },
    { id: nid(), modelColor: C.gray, shape: rect(250, 140, 10, 50) },
    { id: nid(), modelColor: C.yellow, shape: circle(200, 290, 12) },
    { id: nid(), modelColor: C.red, shape: polygon('260,180 290,180 275,150') },
  ];
  return {
    id: `train-${title}`,
    title,
    category: 'Véhicules',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function boatPage(title: string, emoji: string, hull: string, sail: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: hull, shape: polygon('60,280 340,280 300,340 100,340') },
    { id: nid(), modelColor: sail, shape: polygon('200,90 200,260 290,260') },
    { id: nid(), modelColor: sail, shape: polygon('190,140 190,260 110,260') },
    { id: nid(), modelColor: C.brown, shape: rect(196, 80, 8, 200) },
    { id: nid(), modelColor: C.red, shape: polygon('204,80 240,80 240,100 204,100') },
    { id: nid(), modelColor: C.skyblue, shape: p('M 0 340 Q 100 360 200 340 Q 300 360 400 340 L 400 400 L 0 400 Z') },
    { id: nid(), modelColor: C.white, shape: circle(330, 80, 8) },
  ];
  return {
    id: `boat-${title}`,
    title,
    category: 'Véhicules',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function planePage(title: string, emoji: string, body: string, wing: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: ellipse(200, 200, 120, 30) },
    { id: nid(), modelColor: wing, shape: polygon('120,200 60,150 60,200') },
    { id: nid(), modelColor: wing, shape: polygon('280,200 340,150 340,200') },
    { id: nid(), modelColor: wing, shape: polygon('170,200 170,140 230,140 230,200') },
    { id: nid(), modelColor: body, shape: polygon('300,200 340,180 340,220') },
    { id: nid(), modelColor: C.skyblue, shape: circle(260, 195, 12) },
    { id: nid(), modelColor: C.yellow, shape: circle(310, 200, 6) },
  ];
  return {
    id: `plane-${title}`,
    title,
    category: 'Véhicules',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [],
  };
}

function fruitPage(title: string, emoji: string, body: string, leaf: string): ColoringPage {
  const r: Region[] = [
    { id: nid(), modelColor: body, shape: circle(200, 220, 100) },
    { id: nid(), modelColor: leaf, shape: ellipse(200, 110, 30, 15) },
    { id: nid(), modelColor: C.brown, shape: rect(196, 90, 8, 30) },
  ];
  return {
    id: `fruit-${title}`,
    title,
    category: 'Gourmandises',
    emoji,
    viewBox: '0 0 400 400',
    regions: r,
    decorations: [DEC.smile(200, 230, 30), ...DEC.eyes(200, 200)],
  };
}

/* ============================ BUILD THE LIST ============================ */

export const PAGES: ColoringPage[] = [
  // Animals
  catPage('Minou', '🐱', C.orange, C.beige),
  catPage('Nénuphar', '🐈', C.gray, C.white),
  catPage('Tigre', '🐯', C.orange, C.white),
  catPage('Lion', '🦁', C.gold, C.beige),
  dogPage('Rex', '🐶', C.brown, C.black),
  dogPage('Caramel', '🐕', C.gold, C.white),
  dogPage('Tache', '🐩', C.white, C.black),
  rabbitPage('Cottontail', '🐰', C.white),
  rabbitPage('Velours', '🐇', C.brown),
  rabbitPage('Neige', '🐰', C.ltgray),
  bearPage('Teddy', '🐻', C.brown, C.beige),
  bearPage('Panda', '🐼', C.white, C.black),
  bearPage('Polaire', '🐻‍❄️', C.white, C.white),
  birdPage('Tweety', '🐦', C.yellow, C.yellow, C.yellow),
  birdPage('Robin', '🐦', C.red, C.brown, C.red),
  birdPage('Blue', '🐦', C.blue, C.blue, C.white),
  birdPage('Canard', '🦆', C.yellow, C.orange, C.yellow),
  fishPage('Nemo', '🐠', C.orange, C.white),
  fishPage('Bubble', '🐟', C.blue, C.cyan),
  fishPage('Goldie', '🐡', C.yellow, C.orange),
  elephantPage('Dumbo', '🐘', C.gray),
  elephantPage('Babar', '🐘', C.brown),
  simpleAnimalPage('frog-green', 'Grenouille', '🐸', C.green, {
    regions: [{ id: nid(), modelColor: C.green, shape: ellipse(170, 110, 20, 25) }, { id: nid(), modelColor: C.green, shape: ellipse(230, 110, 20, 25) }],
  }),
  simpleAnimalPage('mouse-mickey', 'Souris', '🐭', C.gray),
  simpleAnimalPage('pig-pink', 'Cochon', '🐷', C.pink, {
    regions: [{ id: nid(), modelColor: C.pink, shape: ellipse(200, 165, 20, 15) }],
  }),
  simpleAnimalPage('cow-spots', 'Vache', '🐮', C.white, {
    regions: [{ id: nid(), modelColor: C.brown, shape: ellipse(170, 250, 30, 25) }, { id: nid(), modelColor: C.pink, shape: ellipse(200, 170, 25, 18) }],
  }),
  simpleAnimalPage('sheep-wooly', 'Mouton', '🐑', C.white, {
    regions: [{ id: nid(), modelColor: C.white, shape: circle(150, 250, 25) }, { id: nid(), modelColor: C.white, shape: circle(250, 250, 25) }],
  }),
  simpleAnimalPage('fox-red', 'Renard', '🦊', C.orange, {
    regions: [{ id: nid(), modelColor: C.white, shape: ellipse(200, 180, 25, 20) }, { id: nid(), modelColor: C.orange, shape: polygon('150,100 175,130 165,140') }, { id: nid(), modelColor: C.orange, shape: polygon('250,100 225,130 235,140') }],
  }),
  simpleAnimalPage('monkey-bobo', 'Singe', '🐵', C.brown, {
    regions: [{ id: nid(), modelColor: C.skin, shape: ellipse(200, 175, 30, 22) }, { id: nid(), modelColor: C.skin, shape: circle(165, 120, 18) }, { id: nid(), modelColor: C.skin, shape: circle(235, 120, 18) }],
  }),
  simpleAnimalPage('dino-green', 'Dino', '🦖', C.green),
  simpleAnimalPage('dino-rex', 'Rex', '🦕', C.ltgreen),
  simpleAnimalPage('turtle-green', 'Tortue', '🐢', C.green, {
    regions: [{ id: nid(), modelColor: C.green, shape: ellipse(200, 250, 70, 50) }, { id: nid(), modelColor: C.brown, shape: circle(200, 250, 30) }],
  }),
  simpleAnimalPage('hedgehog-spike', 'Hérisson', '🦔', C.brown),
  simpleAnimalPage('penguin-tux', 'Pingouin', '🐧', C.black, {
    regions: [{ id: nid(), modelColor: C.white, shape: ellipse(200, 260, 50, 70) }, { id: nid(), modelColor: C.orange, shape: polygon('188,165 212,165 200,180') }],
  }),
  simpleAnimalPage('giraffe-tall', 'Girafe', '🦒', C.gold, {
    regions: [{ id: nid(), modelColor: C.brown, shape: circle(170, 230, 12) }, { id: nid(), modelColor: C.brown, shape: circle(230, 260, 12) }, { id: nid(), modelColor: C.brown, shape: circle(200, 290, 10) }],
  }),
  simpleAnimalPage('snake-green', 'Serpent', '🐍', C.green),
  simpleAnimalPage('owl-wise', 'Hibou', '🦉', C.brown, {
    regions: [{ id: nid(), modelColor: C.gold, shape: circle(180, 145, 14) }, { id: nid(), modelColor: C.gold, shape: circle(220, 145, 14) }],
  }),
  butterflyPage('Papillon', '🦋', C.purple, C.pink),
  butterflyPage('Morpho', '🦋', C.blue, C.cyan),
  butterflyPage('Sunset', '🦋', C.orange, C.yellow),
  butterflyPage('Monarch', '🦋', C.orange, C.black),
  simpleAnimalPage('bee-buzzy', 'Abeille', '🐝', C.yellow, {
    regions: [{ id: nid(), modelColor: C.black, shape: rect(160, 230, 80, 12) }, { id: nid(), modelColor: C.black, shape: rect(160, 260, 80, 12) }, { id: nid(), modelColor: C.white, shape: ellipse(160, 200, 25, 15) }],
  }),
  simpleAnimalPage('ladybug-red', 'Coccinelle', '🐞', C.red, {
    regions: [{ id: nid(), modelColor: C.black, shape: circle(170, 250, 10) }, { id: nid(), modelColor: C.black, shape: circle(230, 250, 10) }, { id: nid(), modelColor: C.black, shape: circle(200, 280, 8) }],
  }),
  simpleAnimalPage('crab-red', 'Crabe', '🦀', C.red),
  simpleAnimalPage('octo-purple', 'Pieuvre', '🐙', C.purple),
  simpleAnimalPage('star-yellow', 'Étoile', '⭐', C.yellow),

  // Nature / scenes
  housePage('Maison', '🏠', C.beige, C.red),
  housePage('Chalet', '🏡', C.white, C.brown),
  housePage('Château', '🏰', C.gray, C.red),
  housePage('Cottage', '🏠', C.yellow, C.purple),
  housePage('Igloo', '🏠', C.skyblue, C.white),
  treePage('Pommier', '🌳', C.green),
  treePage('Sapin', '🌲', C.green),
  treePage('Chêne', '🌳', C.ltgreen),
  treePage('Saule', '🌳', C.leafgreen),
  treePage('Érable', '🌳', C.orange),
  flowerPage('Tournesol', '🌻', C.yellow, C.brown),
  flowerPage('Tulipe', '🌷', C.red, C.yellow),
  flowerPage('Marguerite', '🌼', C.white, C.yellow),
  flowerPage('Rose', '🌹', C.pink, C.yellow),
  flowerPage('Bleuet', '🌸', C.blue, C.yellow),
  sunPage('Soleil', '☀️'),
  rainbowPage('Arc-en-ciel', '🌈'),
  landscapePage('Prairie', '🏞️', C.skyblue, C.green),
  landscapePage('Plage', '🏖️', C.skyblue, C.beige),
  landscapePage('Désert', '🏜️', C.skyblue, C.gold),
  mountainPage('Montagne', '⛰️'),
  mountainPage('Volcan', '🌋'),

  // Characters
  princessPage('Princesse', '👸', C.pink, C.yellow),
  princessPage('Belle', '👸', C.blue, C.brown),
  princessPage('Aurore', '👸', C.purple, C.gold),
  robotPage('Robot', '🤖', C.gray, C.red),
  robotPage('Méca', '🤖', C.blue, C.yellow),
  robotPage('Bolt', '🤖', C.teal, C.orange),
  clownPage('Jojo', '🤡', C.red),
  clownPage('Rire', '🤡', C.blue),
  knightPage('Chevalier', '🛡️', C.gray),
  knightPage('Arthur', '⚔️', C.blue),
  astronautPage('Spationaute', '👨‍🚀', C.white),
  astronautPage('Lune', '👩‍🚀', C.ltgray),
  wizardPage('Magicien', '🧙', C.blue),
  wizardPage('Merlin', '🧙‍♂️', C.purple),
  fairyPage('Fée', '🧚', C.pink, C.lavender),
  fairyPage('Coraline', '🧚‍♀️', C.cyan, C.white),
  piratePage('Pirate', '🏴‍☠️', C.red),
  piratePage('Barbe', '🏴‍☠️', C.black),
  superheroPage('Héros', '🦸', C.red, C.red),
  superheroPage('Captain', '🦸‍♂️', C.blue, C.blue),
  superheroPage('Magic', '🦸‍♀️', C.purple, C.pink),

  // Food / objects
  iceCreamPage('Glace', '🍦', C.pink, C.white, C.brown),
  iceCreamPage('Sorbet', '🍨', C.orange, C.yellow, C.red),
  iceCreamPage('Choco', '🍦', C.brown, C.pink, C.white),
  cakePage('Gâteau', '🎂', C.pink, C.yellow),
  cakePage('Anniversaire', '🍰', C.brown, C.pink),
  cakePage('Forêt', '🍰', C.brown, C.red),
  candyPage('Bonbon', '🍬', C.red, C.blue),
  candyPage('Sucette', '🍭', C.orange, C.yellow),
  candyPage('Chewing', '🍬', C.green, C.pink),
  fruitPage('Pomme', '🍎', C.red, C.green),
  fruitPage('Citron', '🍋', C.yellow, C.green),
  fruitPage('Orange', '🍊', C.orange, C.green),
  fruitPage('Cerise', '🍒', C.red, C.green),
  fruitPage('Fraise', '🍓', C.red, C.green),
  fruitPage('Raisin', '🍇', C.purple, C.green),
  fruitPage('Pasteque', '🍉', C.green, C.green),
  fruitPage('Banane', '🍌', C.yellow, C.green),

  // Vehicles
  carPage('Voiture', '🚗', C.red, C.red),
  carPage('Sport', '🏎️', C.yellow, C.black),
  carPage('Taxi', '🚕', C.gold, C.gold),
  carPage('Bus', '🚌', C.blue, C.blue),
  rocketPage('Fusée', '🚀', C.white),
  rocketPage('Apollo', '🚀', C.gray),
  trainPage('Train', '🚂', C.red),
  trainPage('Loco', '🚃', C.green),
  boatPage('Bateau', '⛵', C.brown, C.white),
  boatPage('Yacht', '🛥️', C.white, C.blue),
  planePage('Avion', '✈️', C.white, C.blue),
  planePage('Jumbo', '🛩️', C.red, C.white),

  // New characters
  stitchPage('Stitch', '👽', C.cyan),
  stitchPage('Stitch rose', '👽', C.pink),
  stitchPage('Stitch violet', '👽', C.purple),
  stitchPage('Stitch jaune', '👽', C.yellow),
  stitchPage('Stitch vert', '👽', C.ltgreen),
  stitchPage('Stitch orange', '👽', C.orange),
  spidermanPage('Spider-Man', '🕷️'),
  spidermanPage('Héros', '🕷️'),
  supermanPage('Superman', '🦸'),
  supermanPage('Clark', '🦸‍♂️'),

  // New animals
  whalePage('Baleine', '🐳', C.blue),
  whalePage('Bébé baleine', '🐋', C.cyan),
  simpleAnimalPage('dolphin-blue', 'Dauphin', '🐬', C.blue, {
    regions: [{ id: nid(), modelColor: C.white, shape: ellipse(200, 260, 40, 25) }],
  }),
  simpleAnimalPage('shark-gray', 'Requin', '🦈', C.gray),
  simpleAnimalPage('octopus-purple', 'Pieuvre', '🐙', C.purple),
  simpleAnimalPage('crab-orange', 'Crabe', '🦀', C.orange),
  simpleAnimalPage('jellyfish-pink', 'Méduse', '🪼', C.pink, {
    regions: [
      { id: nid(), modelColor: C.pink, shape: p('M 160 280 L 160 340 M 180 280 L 175 350 M 200 280 L 200 360 M 220 280 L 225 350 M 240 280 L 240 340') },
    ],
  }),
  simpleAnimalPage('seahorse-yellow', 'Hippocampe', '🐠', C.yellow),
  simpleAnimalPage('turtle-sea', 'Tortue mer', '🐢', C.green, {
    regions: [{ id: nid(), modelColor: C.brown, shape: ellipse(200, 250, 60, 40) }],
  }),

  // New cakes / sweets
  cupcakePage('Cupcake', '🧁', C.brown, C.pink),
  cupcakePage('Choco', '🧁', C.darkbrown, C.white),
  cupcakePage('Fraise', '🧁', C.beige, C.red),
  donutPage('Donut', '🍩', C.pink, C.yellow, C.blue),
  donutPage('Choco', '🍩', C.brown, C.red, C.yellow),
  donutPage('Vanille', '🍩', C.yellow, C.green, C.pink),
  cakePage('Cupcake royal', '🎂', C.purple, C.gold),
  cakePage('Fête', '🍰', C.blue, C.yellow),
  candyPage('Chocolat', '🍫', C.brown, C.gold),
  candyPage('Cookie', '🍪', C.brown, C.darkbrown),

  // New landscapes
  oceanPage('Océan', '🌊'),
  forestPage('Forêt', '🌲'),
  farmPage('Ferme', '🚜'),
  landscapePage('Jardin', '🌻', C.skyblue, C.ltgreen),
  landscapePage('Montagne lac', '🏞️', C.skyblue, C.leafgreen),

  // Pages with real photo references
  (() => {
    const page = catPage('Minou photo', '🐱', C.orange, C.beige);
    page.photo = 'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg?cs=srgb&dl=pexels-pixabay-104827.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = dogPage('Rex photo', '🐶', C.brown, C.black);
    page.photo = 'https://images.pexels.com/photos/58997/pexels-photo-58997.jpeg?cs=srgb&dl=pexels-charles-58997.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = butterflyPage('Papillon photo', '🦋', C.orange, C.black);
    page.photo = 'https://images.pexels.com/photos/1098452/pexels-photo-1098452.jpeg?cs=srgb&dl=pexels-pixabay-1098452.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = flowerPage('Tournesol photo', '🌻', C.yellow, C.brown);
    page.photo = 'https://images.pexels.com/photos/46231/orange-yellow-flower-blossom-spring.jpg?cs=srgb&dl=pexels-pixabay-46231.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = treePage('Sapin photo', '🌲', C.green);
    page.photo = 'https://images.pexels.com/photos/1632790/pexels-photo-1632790.jpeg?cs=srgb&dl=pexels-pixabay-1632790.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = mountainPage('Montagne photo', '⛰️');
    page.photo = 'https://images.pexels.com/photos/618833/pexels-photo-618833.jpeg?cs=srgb&dl=pexels-pixabay-618833.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = cakePage('Gâteau photo', '🎂', C.pink, C.yellow);
    page.photo = 'https://images.pexels.com/photos/1096915/pexels-photo-1096915.jpeg?cs=srgb&dl=pexels-mali-ma-1096915.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = whalePage('Baleine photo', '🐳', C.blue);
    page.photo = 'https://images.pexels.com/photos/1309219/pexels-photo-1309219.jpeg?cs=srgb&dl=pexels-pixabay-1309219.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = birdPage('Canard photo', '🦆', C.yellow, C.orange, C.yellow);
    page.photo = 'https://images.pexels.com/photos/162140/duckling-bird-yellow-cute-162140.jpeg?cs=srgb&dl=pexels-pixabay-162140.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = rabbitPage('Lapin photo', '🐰', C.white);
    page.photo = 'https://images.pexels.com/photos/326875/pexels-photo-326875.jpeg?cs=srgb&dl=pexels-pixabay-326875.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = bearPage('Teddy photo', '🐻', C.brown, C.beige);
    page.photo = 'https://images.pexels.com/photos/207891/pexels-photo-207891.jpeg?cs=srgb&dl=pexels-pixabay-207891.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = fishPage('Nemo photo', '🐠', C.orange, C.white);
    page.photo = 'https://images.pexels.com/photos/1287107/pexels-photo-1287107.jpeg?cs=srgb&dl=pexels-pixabay-1287107.jpg&fm=jpg&w=400';
    return page;
  })(),
  (() => {
    const page = landscapePage('Prairie photo', '🏞️', C.skyblue, C.green);
    page.photo = 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?cs=srgb&dl=pexels-pixabay-417074.jpg&fm=jpg&w=400';
    return page;
  })(),
];

export const CATEGORIES = ['Animaux', 'Paysages', 'Maisons', 'Personnages', 'Gourmandises', 'Véhicules'];

export function getPageById(id: string): ColoringPage | undefined {
  return PAGES.find((p) => p.id === id);
}
