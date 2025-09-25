import { useState, useEffect } from 'react';
import { useGlobal } from '../context/GlobalContext';
import { safeToastSuccess, safeToastError } from '../utils/toast';
import { listRewards, redeem } from '../api/rewards';
import type { Reward } from '../api/rewards';

export default function Dashboard() {
  const [tab, setTab] = useState<'transactions' | 'rewards'>('transactions');

  const mockTransactions = [
    { id: 1, merchant: 'TechWorld', date: '2024-01-15', points: 150, amount: 15 },
    { id: 2, merchant: 'FoodDelivery', date: '2024-01-14', points: 80, amount: 8 },
    { id: 3, merchant: 'MegaStore', date: '2024-01-13', points: 200, amount: 20 },
    { id: 4, merchant: 'HomeStyle', date: '2024-01-12', points: 120, amount: 12 },
  ];

  const [rewards, setRewards] = useState<Reward[]>([]);
  // const [loadingRewards, setLoadingRewards] = useState(false);
  const [redeemingId, setRedeemingId] = useState<number | null>(null);

  const { user, openLoginModal, setUser } = useGlobal();

  // Local points state for demo and to reflect server responses
  const [localPoints, setLocalPoints] = useState<number | null>(user ? user.points : null);

  useEffect(() => {
    setLocalPoints(user ? user.points : null);
  }, [user]);

  useEffect(() => {
    let mounted = true;
  listRewards().then((list) => {
      if (!mounted) return;
      setRewards(list);
    }).catch(() => {
      setRewards([]);
  }).finally(() => {});
    return () => { mounted = false; };
  }, []);

  async function handleRedeem(rewardId: number) {
    if (!user) {
      openLoginModal(window.location.pathname);
      return;
    }
    setRedeemingId(rewardId);
    try {
      const res = await redeem(rewardId);
      if (res.success && typeof res.remaining === 'number') {
        setLocalPoints(res.remaining);
        // update global user so header updates
  setUser!({ ...user, points: res.remaining });
  void safeToastSuccess('Recompensa trocada com sucesso!');
      } else {
  void safeToastError('Pontos insuficientes');
      }
    } catch (e) {
      // not authenticated or other error
  openLoginModal(window.location.pathname);
    } finally {
      setRedeemingId(null);
    }
  }

  return (
    <div className="min-h-[80vh] bg-gray-50 flex flex-col justify-center py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="flex flex-col justify-start items-start w-full">
          <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-800 bg-clip-text text-transparent text-left">
            {user ? `Olá, ${user.name}!` : 'Olá, Novo Usuário!'}
          </h1>
          <p className="text-gray-600 mb-6">Bienvenido al panel de control. Aquí podrás ver métricas y acceso rápido a tus acciones.</p>
          <div className="w-full">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              {/* Tabs */}
              <div className="mb-4">
                <div className="bg-gray-100 rounded-xl p-1">
                  <div className="flex">
                    <button
                      onClick={() => setTab('transactions')}
                      className={`w-1/2 px-6 py-2 text-center ${tab === 'transactions' ? 'bg-white shadow text-gray-900 rounded-lg' : 'text-gray-500'} font-medium`}
                    >
                      Transações
                    </button>
                    <button
                      onClick={() => setTab('rewards')}
                      className={`w-1/2 px-6 py-2 text-center ${tab === 'rewards' ? 'bg-white shadow text-gray-900 rounded-lg' : 'text-gray-500'} font-medium`}
                    >
                      Recompensas
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              {tab === 'transactions' && (
                <div>
                  <h3 className="text-lg font-bold mb-4">Transações Recentes</h3>
                  <div>
                    {!user ? (
                      <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4 text-yellow-800">
                        Você ainda não realizou transações com a YunY
                      </div>
                    ) : (
                      mockTransactions.map((t) => (
                        <div key={t.id} className="bg-gray-50 rounded-lg p-4 flex items-center justify-between mb-4">
                          <div>
                            <div className="font-semibold text-gray-800">{t.merchant}</div>
                            <div className="text-sm text-gray-400">{t.date}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-green-600 font-bold">+{t.points}</div>
                            <div className="text-sm text-gray-500">R$ {t.amount.toFixed(2)}</div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {tab === 'rewards' && (
                <div>
                  <h3 className="text-lg font-bold mb-4">Recompensas</h3>
                  <div>
                    {rewards.map((r) => {
                      const available = localPoints ?? (user ? user.points : 0);
                      const canRedeem = !!user && available >= r.points;
                      const isRedeeming = redeemingId === r.id;
                      return (
                        <div key={r.id} className="bg-gray-50 rounded-lg p-4 flex items-center justify-between mb-4">
                          <div>
                            <div className="font-semibold text-gray-800">{r.title}</div>
                            <div className="text-sm text-gray-400">{r.points.toLocaleString('pt-BR')} pontos</div>
                          </div>
                          <div className="text-right">
                            <div className="text-purple-600 font-bold mb-2">{r.points} pts</div>
                            {user ? (
                              canRedeem ? (
                                <button onClick={() => handleRedeem(r.id)} disabled={isRedeeming} className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold">{isRedeeming ? 'Trocando...' : 'Trocar'}</button>
                              ) : (
                                <button className="px-4 py-2 bg-gray-100 text-gray-500 rounded-lg" disabled>Insuficiente</button>
                              )
                            ) : (
                              <button onClick={() => handleRedeem(r.id)} className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold">Trocar</button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-stretch w-full">
          <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm min-h-[320px] flex flex-col justify-start">
            <h2 className="text-2xl font-extrabold mb-4 bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-800 bg-clip-text text-transparent text-left">Acciones rápidas</h2>
            <div className="flex flex-col gap-4">
              <button className="w-full py-3 rounded-lg bg-purple-600 text-white font-bold text-lg hover:bg-purple-700 transition">Ir a productos</button>
              <button className="w-full py-3 rounded-lg bg-gray-100 text-gray-700 font-semibold text-lg hover:bg-gray-200 transition">Ver historial</button>
            </div>
            <div className="flex-1"></div>
            <div className="text-xs text-gray-400 mt-6">(Más módulos se podrán agregar aquí)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
