import { describe, it, expect } from 'vitest';
import { SHOP_REWARDS } from '@/data/rewards';
import { PAGES } from '@/data/pages';

describe('Rewards shop', () => {
  it('has at least 20 rewards', () => {
    expect(SHOP_REWARDS.length).toBeGreaterThanOrEqual(20);
  });

  it('every reward has a unique id', () => {
    const ids = SHOP_REWARDS.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every reward has a positive cost', () => {
    SHOP_REWARDS.forEach((r) => {
      expect(r.cost).toBeGreaterThan(0);
    });
  });

  it('has the three tiers', () => {
    const tiers = new Set(SHOP_REWARDS.map((r) => r.tier));
    expect(tiers.has('petit')).toBe(true);
    expect(tiers.has('moyen')).toBe(true);
    expect(tiers.has('gros')).toBe(true);
  });

  it('gros tier costs more than petit tier', () => {
    const gros = SHOP_REWARDS.filter((r) => r.tier === 'gros');
    const petit = SHOP_REWARDS.filter((r) => r.tier === 'petit');
    const minGros = Math.min(...gros.map((r) => r.cost));
    const maxPetit = Math.max(...petit.map((r) => r.cost));
    expect(minGros).toBeGreaterThan(maxPetit);
  });
});

describe('Coloring pages', () => {
  it('has at least 150 pages', () => {
    expect(PAGES.length).toBeGreaterThanOrEqual(150);
  });

  it('every page has a unique id', () => {
    const ids = PAGES.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every page has at least 3 regions', () => {
    PAGES.forEach((p) => {
      expect(p.regions.length).toBeGreaterThanOrEqual(3);
    });
  });

  it('every page has a non-empty title', () => {
    PAGES.forEach((p) => {
      expect(p.title.length).toBeGreaterThan(0);
    });
  });

  it('has Stitch in multiple colors', () => {
    const stitchPages = PAGES.filter((p) => p.id.startsWith('stitch-'));
    expect(stitchPages.length).toBeGreaterThanOrEqual(5);
  });

  it('has pages with real photos', () => {
    const photoPages = PAGES.filter((p) => p.photo);
    expect(photoPages.length).toBeGreaterThanOrEqual(10);
  });

  it('photo URLs are valid https URLs', () => {
    PAGES.forEach((p) => {
      if (p.photo) {
        expect(p.photo).toMatch(/^https:\/\/.+/);
      }
    });
  });
});
