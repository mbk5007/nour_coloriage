export interface ShopReward {
  id: string;
  icon: string;
  name: string;
  cost: number;
  tier: 'petit' | 'moyen' | 'gros';
}

export const SHOP_REWARDS: ShopReward[] = [
  // Petits lots (bonbons, fleurs)
  { id: 'candy', icon: '🍬', name: 'Bonbon', cost: 20, tier: 'petit' },
  { id: 'lollipop', icon: '🍭', name: 'Sucette', cost: 25, tier: 'petit' },
  { id: 'icecream', icon: '🍦', name: 'Glace', cost: 30, tier: 'petit' },
  { id: 'flower', icon: '🌸', name: 'Fleur', cost: 35, tier: 'petit' },
  { id: 'balloon', icon: '🎈', name: 'Ballon', cost: 40, tier: 'petit' },
  { id: 'cookie', icon: '🍪', name: 'Cookie', cost: 45, tier: 'petit' },
  { id: 'cupcake', icon: '🧁', name: 'Cupcake', cost: 50, tier: 'petit' },
  { id: 'star', icon: '⭐', name: 'Étoile', cost: 55, tier: 'petit' },

  // Moyens lots (jouets, gâteaux, animaux)
  { id: 'teddy', icon: '🧸', name: 'Ours en peluche', cost: 80, tier: 'moyen' },
  { id: 'train', icon: '🚂', name: 'Petit train', cost: 90, tier: 'moyen' },
  { id: 'puzzle', icon: '🧩', name: 'Puzzle', cost: 100, tier: 'moyen' },
  { id: 'cake', icon: '🎂', name: 'Gâteau', cost: 110, tier: 'moyen' },
  { id: 'doll', icon: '🪆', name: 'Poupée Barbie', cost: 120, tier: 'moyen' },
  { id: 'kitten', icon: '🐱', name: 'Chaton', cost: 130, tier: 'moyen' },
  { id: 'puppy', icon: '🐶', name: 'Chiot', cost: 140, tier: 'moyen' },
  { id: 'bunny', icon: '🐰', name: 'Lapin', cost: 150, tier: 'moyen' },
  { id: 'fish', icon: '🐠', name: 'Poisson', cost: 160, tier: 'moyen' },
  { id: 'robot', icon: '🤖', name: 'Robot', cost: 170, tier: 'moyen' },
  { id: 'trophy', icon: '🏆', name: 'Trophée', cost: 180, tier: 'moyen' },

  // Gros lot
  { id: 'youtube', icon: '📺', name: '5 minutes de YouTube', cost: 250, tier: 'gros' },
  { id: 'youtube2', icon: '🎬', name: '5 minutes de dessin animé', cost: 300, tier: 'gros' },
  { id: 'gift', icon: '🎁', name: 'Gros cadeau surprise', cost: 350, tier: 'gros' },
];

export const TIER_LABELS: Record<ShopReward['tier'], string> = {
  petit: 'Petits lots',
  moyen: 'Lots moyens',
  gros: 'Gros lots',
};

export const TIER_COLORS: Record<ShopReward['tier'], string> = {
  petit: 'bg-leaf-100 text-leaf-600',
  moyen: 'bg-sunny-100 text-sunny-700',
  gros: 'bg-berry-100 text-berry-600',
};
