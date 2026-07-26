import { useMemo, useState } from 'react';
import { ArrowLeft, Check, Gift, Star, Trophy } from 'lucide-react';
import { SHOP_REWARDS, TIER_LABELS, TIER_COLORS } from '@/data/rewards';
import type { EarnedReward } from '@/types';

interface Props {
  onBack: () => void;
  earnedRewards: EarnedReward[];
  totalPoints: number;
  spentPoints: number;
  onBuy: (reward: { id: string; icon: string; name: string; cost: number }) => boolean;
}

type Tab = 'shop' | 'mine';

export function RewardsScreen({ onBack, earnedRewards, totalPoints, spentPoints, onBuy }: Props) {
  const [tab, setTab] = useState<Tab>('shop');
  const [justBought, setJustBought] = useState<EarnedReward | null>(null);
  const [shakeId, setShakeId] = useState<string | null>(null);

  const available = totalPoints - spentPoints;

  const grouped = useMemo(() => {
    const g: Record<string, typeof SHOP_REWARDS> = { petit: [], moyen: [], gros: [] };
    SHOP_REWARDS.forEach((r) => g[r.tier].push(r));
    return g;
  }, []);

  const handleBuy = (reward: { id: string; icon: string; name: string; cost: number }) => {
    const ok = onBuy(reward);
    if (ok) {
      setJustBought({
        id: `${reward.id}-${Date.now()}`,
        rewardId: reward.id,
        icon: reward.icon,
        name: reward.name,
        cost: reward.cost,
        date: Date.now(),
      });
    } else {
      setShakeId(reward.id);
      setTimeout(() => setShakeId(null), 500);
    }
  };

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
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 flex-1">
            <Gift className="text-grape-500" /> Récompenses
          </h2>
          <div className="flex items-center gap-2 bg-sunny-100 px-4 py-2 rounded-full shadow-chunky">
            <Star size={20} className="text-sunny-600 fill-sunny-500" />
            <span className="font-bold text-sunny-700 text-lg">{available}</span>
            <span className="text-xs font-bold text-sunny-600">pts</span>
          </div>
        </div>

        <div className="mt-3 flex gap-2 justify-center max-w-3xl mx-auto">
          <button
            onClick={() => setTab('shop')}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
              tab === 'shop' ? 'bg-berry-500 text-white shadow-chunky' : 'bg-white text-gray-600 border-2 border-gray-200'
            }`}
          >
            🛍️ Boutique
          </button>
          <button
            onClick={() => setTab('mine')}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
              tab === 'mine' ? 'bg-leaf-500 text-white shadow-chunky' : 'bg-white text-gray-600 border-2 border-gray-200'
            }`}
          >
            🎁 Mes cadeaux ({earnedRewards.length})
          </button>
        </div>
      </header>

      <div className="flex-1 px-4 py-6 max-w-3xl mx-auto w-full">
        {tab === 'shop' ? (
          <div className="flex flex-col gap-6">
            {(['petit', 'moyen', 'gros'] as const).map((tier) => (
              <div key={tier}>
                <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-3 ${TIER_COLORS[tier]}`}>
                  {TIER_LABELS[tier]}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {grouped[tier].map((reward) => {
                    const canAfford = available >= reward.cost;
                    const shaking = shakeId === reward.id;
                    return (
                      <button
                        key={reward.id}
                        onClick={() => handleBuy(reward)}
                        className={`bg-white rounded-3xl p-4 shadow-chunky text-center transition-all active:translate-y-1 ${
                          canAfford ? 'hover:shadow-pop' : 'opacity-60'
                        } ${shaking ? 'animate-wiggle' : ''}`}
                      >
                        <div className="text-5xl mb-2">{reward.icon}</div>
                        <div className="font-bold text-gray-700 text-sm leading-tight min-h-[2.5rem] flex items-center justify-center">
                          {reward.name}
                        </div>
                        <div
                          className={`mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${
                            canAfford ? 'bg-sunny-100 text-sunny-700' : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          <Star size={14} className={canAfford ? 'fill-sunny-500 text-sunny-500' : ''} />
                          {reward.cost}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            {earnedRewards.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-20">
                <div className="text-7xl mb-4 animate-floaty">🎁</div>
                <p className="text-xl font-bold text-gray-600">Pas encore de cadeau</p>
                <p className="text-gray-500 mt-2">Colorie des images pour gagner des points, puis échange-les contre des cadeaux dans la boutique !</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-white rounded-3xl p-4 shadow-chunky text-center">
                    <div className="text-3xl mb-1">🏆</div>
                    <div className="text-3xl font-bold text-berry-600">{earnedRewards.length}</div>
                    <div className="text-sm font-bold text-gray-500">Cadeaux gagnés</div>
                  </div>
                  <div className="bg-white rounded-3xl p-4 shadow-chunky text-center">
                    <div className="text-3xl mb-1">⭐</div>
                    <div className="text-3xl font-bold text-sunny-600">{totalPoints}</div>
                    <div className="text-sm font-bold text-gray-500">Points au total</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {earnedRewards.map((r) => (
                    <div key={r.id} className="bg-white rounded-3xl p-4 shadow-chunky text-center animate-pop">
                      <div className="text-5xl mb-2">{r.icon}</div>
                      <div className="font-bold text-gray-700 text-sm">{r.name}</div>
                      <div className="mt-2 inline-flex items-center gap-1 bg-sunny-100 px-2 py-0.5 rounded-full">
                        <Trophy size={12} className="text-sunny-600" />
                        <span className="text-xs font-bold text-sunny-700">{r.cost} pts</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {justBought && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-6">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full text-center shadow-pop animate-pop">
            <div className="text-7xl mb-3 animate-bounceSlow">{justBought.icon}</div>
            <h3 className="text-2xl font-bold text-berry-600 mb-1">Cadeau débloqué !</h3>
            <p className="text-gray-600 mb-4">Tu as choisi : <b>{justBought.name}</b></p>
            <div className="inline-flex items-center gap-2 bg-leaf-100 rounded-3xl px-5 py-3 mb-5">
              <Check size={24} className="text-leaf-600" strokeWidth={3} />
              <span className="font-bold text-leaf-700">Ajouté à tes cadeaux</span>
            </div>
            <button
              onClick={() => setJustBought(null)}
              className="px-8 py-3 rounded-full bg-berry-500 text-white text-lg font-bold shadow-chunky active:translate-y-1"
            >
              Youpi !
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
