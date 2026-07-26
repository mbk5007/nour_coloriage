import { useCallback, useEffect, useState } from 'react';
import type { ProgressState, EarnedReward } from '@/types';

const STORAGE_KEY = 'nour-coloriage-progress';

const EMPTY: ProgressState = {
  playerName: '',
  colorings: {},
  earnedRewards: [],
  completed: [],
  totalPoints: 0,
  spentPoints: 0,
};

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      playerName: parsed.playerName ?? '',
      colorings: parsed.colorings ?? {},
      earnedRewards: parsed.earnedRewards ?? [],
      completed: parsed.completed ?? [],
      totalPoints: parsed.totalPoints ?? 0,
      spentPoints: parsed.spentPoints ?? 0,
    };
  } catch {
    return EMPTY;
  }
}

function save(s: ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(EMPTY);

  useEffect(() => {
    setState(load());
  }, []);

  const saveColoring = useCallback(
    (pageId: string, regions: Record<string, string>) => {
      setState((prev) => {
        const next: ProgressState = {
          ...prev,
          colorings: { ...prev.colorings, [pageId]: regions },
        };
        save(next);
        return next;
      });
    },
    []
  );

  const clearColoring = useCallback((pageId: string) => {
    setState((prev) => {
      const colorings = { ...prev.colorings };
      delete colorings[pageId];
      const next: ProgressState = { ...prev, colorings };
      save(next);
      return next;
    });
  }, []);

  // Award points for completing a page (only first time)
  const awardPoints = useCallback((pageId: string, points: number) => {
    setState((prev) => {
      if (prev.completed.includes(pageId)) return prev;
      const next: ProgressState = {
        ...prev,
        totalPoints: prev.totalPoints + points,
        completed: [...prev.completed, pageId],
      };
      save(next);
      return next;
    });
  }, []);

  // Buy a reward from the shop
  const buyReward = useCallback((reward: { id: string; icon: string; name: string; cost: number }) => {
    let success = false;
    setState((prev) => {
      const available = prev.totalPoints - prev.spentPoints;
      if (available < reward.cost) return prev;
      success = true;
      const earned: EarnedReward = {
        id: `${reward.id}-${Date.now()}`,
        rewardId: reward.id,
        icon: reward.icon,
        name: reward.name,
        cost: reward.cost,
        date: Date.now(),
      };
      const next: ProgressState = {
        ...prev,
        earnedRewards: [earned, ...prev.earnedRewards].slice(0, 200),
        spentPoints: prev.spentPoints + reward.cost,
      };
      save(next);
      return next;
    });
    return success;
  }, []);

  const setPlayerName = useCallback((name: string) => {
    setState((prev) => {
      const next: ProgressState = { ...prev, playerName: name };
      save(next);
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    const next = { ...EMPTY };
    save(next);
    setState(next);
  }, []);

  return { state, saveColoring, clearColoring, awardPoints, buyReward, setPlayerName, resetAll };
}
