import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { CheckCircle2, Coins, Gift, Plus, ShieldCheck } from 'lucide-react';
import {
  ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  CustomerProfile,
  RedemptionRecord,
  RewardItem,
  TabId,
} from '../types';
import { BrandLogo } from './BrandLogo';

interface ClubeHappyTabProps {
  user: User | null;
  authReady: boolean;
  customer: CustomerProfile | null;
  onNavigateTab: (tab: TabId) => void;
  onSignIn: () => Promise<void>;
}

const UPCOMING_CATEGORIES = [
  {
    name: 'Capinhas Personalizadas & Anti-Impacto',
    detail: 'Modelos para iPhone, Samsung Galaxy e Motorola.',
  },
  {
    name: 'Cabos Reforçados & Fontes Turbo',
    detail: 'Acessórios originais USB-C e Lightning para recarga segura.',
  },
  {
    name: 'Películas 3D & Suportes de Mesa',
    detail: 'Proteção com instalação inclusa na loja física em Barueri.',
  },
];

export const ClubeHappyTab: React.FC<ClubeHappyTabProps> = ({
  user,
  authReady,
  customer,
  onNavigateTab,
  onSignIn,
}) => {
  const [rewards, setRewards] = useState<RewardItem[]>([]);
  const [loadingRewards, setLoadingRewards] = useState(true);
  const [redemptions, setRedemptions] = useState<RedemptionRecord[]>([]);
  const [redeemingId, setRedeemingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Admin panel states (visible only for authenticated store admin)
  const isAdmin = Boolean(
    user && user.emailVerified && user.email === ADMIN_EMAIL,
  );
  const [newRewardTitle, setNewRewardTitle] = useState('');
  const [newRewardDesc, setNewRewardDesc] = useState('');
  const [newRewardCat, setNewRewardCat] = useState('Capinhas');
  const [newRewardCost, setNewRewardCost] = useState('100');
  const [savingReward, setSavingReward] = useState(false);

  const [lookupReg, setLookupReg] = useState('');
  const [foundCustomer, setFoundCustomer] = useState<CustomerProfile | null>(
    null,
  );
  const [coinsToCredit, setCoinsToCredit] = useState('50');
  const [adminStatus, setAdminStatus] = useState<string | null>(null);

  const loadRewards = async () => {
    setLoadingRewards(true);
    try {
      const q = isAdmin
        ? query(collection(db, 'rewards'), limit(50))
        : query(
            collection(db, 'rewards'),
            where('active', '==', true),
            limit(50),
          );
      const snap = await getDocs(q);
      const list: RewardItem[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<RewardItem, 'id'>),
      }));
      list.sort((a, b) => a.coinCost - b.coinCost);
      setRewards(list);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'rewards');
    } finally {
      setLoadingRewards(false);
    }
  };

  const loadRedemptions = async () => {
    if (!authReady || !user || !user.emailVerified) {
      setRedemptions([]);
      return;
    }
    try {
      const q = query(
        collection(db, 'redemptions'),
        where('customerId', '==', user.uid),
        limit(30),
      );
      const snap = await getDocs(q);
      const items: RedemptionRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<RedemptionRecord, 'id'>),
      }));
      items.sort((a, b) => {
        const aSec = (a.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
        const bSec = (b.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
        return bSec - aSec;
      });
      setRedemptions(items);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'redemptions');
    }
  };

  useEffect(() => {
    void loadRewards();
  }, [isAdmin]);

  useEffect(() => {
    void loadRedemptions();
  }, [authReady, user?.uid]);

  const handleRedeem = async (reward: RewardItem) => {
    setFeedback(null);
    if (!user || !user.emailVerified) {
      await onSignIn();
      return;
    }
    if (!customer) {
      setFeedback({
        type: 'error',
        message:
          'Conclua seu cadastro na aba Cadastro para gerar seu número e resgatar prêmios.',
      });
      return;
    }
    if (customer.happyCoins < reward.coinCost) {
      setFeedback({
        type: 'error',
        message: `Saldo insuficiente. Você precisa de ${reward.coinCost} Moedas Happy para este resgate.`,
      });
      return;
    }

    setRedeemingId(reward.id);
    try {
      const batch = writeBatch(db);
      const customerRef = doc(db, 'customers', user.uid);
      const redemptionRef = doc(collection(db, 'redemptions'));

      batch.update(customerRef, {
        happyCoins: customer.happyCoins - reward.coinCost,
        updatedAt: serverTimestamp(),
      });
      batch.set(redemptionRef, {
        customerId: user.uid,
        registrationNumber: customer.registrationNumber,
        rewardId: reward.id,
        rewardTitle: reward.title,
        coinCost: reward.coinCost,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await batch.commit();
      setFeedback({
        type: 'success',
        message: `Resgate confirmado! Apresente o número ${customer.registrationNumber} na Happy Shop para retirar "${reward.title}".`,
      });
      await loadRedemptions();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'redemptions');
    } finally {
      setRedeemingId(null);
    }
  };

  const handleCreateReward = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    const cost = Number(newRewardCost);
    if (!newRewardTitle.trim() || !newRewardDesc.trim() || !Number.isInteger(cost) || cost < 1) {
      setAdminStatus('Preencha título, descrição e um valor inteiro positivo de moedas.');
      return;
    }

    setSavingReward(true);
    setAdminStatus(null);
    try {
      await addDoc(collection(db, 'rewards'), {
        title: newRewardTitle.trim().slice(0, 120),
        description: newRewardDesc.trim().slice(0, 300),
        category: newRewardCat.trim().slice(0, 60),
        coinCost: cost,
        active: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNewRewardTitle('');
      setNewRewardDesc('');
      setNewRewardCost('100');
      setAdminStatus('Produto adicionado ao Clube Happy com sucesso.');
      await loadRewards();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'rewards');
    } finally {
      setSavingReward(false);
    }
  };

  const handleToggleReward = async (reward: RewardItem) => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, 'rewards', reward.id), {
        active: !reward.active,
        updatedAt: serverTimestamp(),
      });
      await loadRewards();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `rewards/${reward.id}`);
    }
  };

  const handleLookupCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !lookupReg.trim()) return;
    setAdminStatus(null);
    try {
      const q = query(
        collection(db, 'customers'),
        where('registrationNumber', '==', lookupReg.trim().toUpperCase()),
        limit(1),
      );
      const snap = await getDocs(q);
      if (snap.empty) {
        setFoundCustomer(null);
        setAdminStatus('Nenhum cliente encontrado com esse número de cadastro.');
      } else {
        setFoundCustomer(snap.docs[0].data() as CustomerProfile);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'customers');
    }
  };

  const handleCreditCoins = async () => {
    if (!isAdmin || !foundCustomer) return;
    const amount = Number(coinsToCredit);
    if (!Number.isInteger(amount) || amount < 1) {
      setAdminStatus('Informe uma quantidade inteira positiva de Moedas Happy.');
      return;
    }
    try {
      const nextCoins = Math.min(1000000, foundCustomer.happyCoins + amount);
      await updateDoc(doc(db, 'customers', foundCustomer.uid), {
        happyCoins: nextCoins,
        updatedAt: serverTimestamp(),
      });
      setFoundCustomer({ ...foundCustomer, happyCoins: nextCoins });
      setAdminStatus(
        `${amount} Moedas Happy adicionadas ao cadastro ${foundCustomer.registrationNumber}.`,
      );
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.UPDATE,
        `customers/${foundCustomer.uid}`,
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Cabeçalho da aba com logo */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-2 border-sky-200">
        <div className="space-y-3">
          <BrandLogo size="sm" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A8A] tracking-tight">
            Clube Happy de Recompensas
          </h1>
          <p className="text-sm sm:text-base text-slate-700 max-w-2xl leading-relaxed">
            Acumule Moedas Happy em suas compras na loja e troque por capinhas, películas e acessórios exclusivos.
          </p>
        </div>

        {/* Cartão resumo do saldo do cliente */}
        <div className="bg-gradient-to-br from-[#1E3A8A] via-[#0369A1] to-[#0284C7] text-white border-2 border-[#FACC15] rounded-2xl p-5 min-w-[270px] shadow-md">
          {customer ? (
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="text-xs text-sky-200 mb-0.5 font-mono-tabular">
                  Cadastro {customer.registrationNumber}
                </p>
                <p className="text-sm font-bold text-white truncate max-w-[160px]">
                  {customer.fullName}
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-sky-200 block">Seu saldo</span>
                <span className="text-2xl font-extrabold text-[#FDE047] font-mono-tabular">
                  {customer.happyCoins}
                </span>
                <span className="text-xs text-sky-100 ml-1">moedas</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-white">
                  Ainda não faz parte?
                </p>
                <p className="text-xs text-sky-100">
                  Cadastre-se para acumular moedas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('cadastro')}
                className="px-4 py-2 text-xs font-extrabold text-slate-950 bg-[#FACC15] hover:bg-[#FDE047] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Fazer Cadastro
              </button>
            </div>
          )}
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-2xl border p-4 text-sm flex items-start gap-3 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Catálogo de recompensas */}
      <section aria-labelledby="rewards-catalog-heading" className="space-y-6">
        <div className="flex items-center justify-between">
          <h2
            id="rewards-catalog-heading"
            className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A]"
          >
            Produtos para Resgate
          </h2>
          {!user && (
            <button
              type="button"
              onClick={() => void onSignIn()}
              className="text-xs sm:text-sm font-bold text-[#0284C7] hover:text-[#1E3A8A] cursor-pointer"
            >
              Entrar com Google para consultar saldo
            </button>
          )}
        </div>

        {loadingRewards ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="h-44 bg-white border-2 border-sky-200 rounded-2xl p-6 animate-pulse"
              />
            ))}
          </div>
        ) : rewards.length === 0 ? (
          <div className="bg-white border-2 border-sky-200 rounded-2xl p-8 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FEF9C3] border-2 border-[#FACC15] text-[#B45309] flex items-center justify-center shrink-0">
                <Gift className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1E3A8A]">
                  Catálogo de prêmios em inclusão
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  Os produtos disponíveis para resgate com Moedas Happy estão sendo incluídos pela equipe da Happy Shop. Enquanto isso, faça seu cadastro para garantir seu número e começar a acumular moedas em suas compras na loja.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-sky-100">
              {UPCOMING_CATEGORIES.map((cat) => (
                <div
                  key={cat.name}
                  className="bg-gradient-to-br from-sky-50 via-white to-amber-50/70 border border-sky-200 rounded-xl p-4"
                >
                  <p className="text-xs font-bold text-[#0284C7] mb-1">
                    Em breve no catálogo
                  </p>
                  <h4 className="text-sm font-bold text-[#1E3A8A] mb-1">
                    {cat.name}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {cat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map((reward) => {
              const canAfford = customer && customer.happyCoins >= reward.coinCost;
              return (
                <article
                  key={reward.id}
                  className="bg-white border-2 border-sky-200 hover:border-[#0EA5E9] rounded-2xl p-6 flex flex-col justify-between shadow-sm transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-[#0284C7]">
                        {reward.category}
                      </span>
                      {!reward.active && (
                        <span className="text-xs font-bold text-amber-700">
                          Pausado
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-[#1E3A8A] mb-2">
                      {reward.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {reward.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-sky-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">
                        Valor do resgate
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-lg font-extrabold text-[#1E3A8A] font-mono-tabular">
                        <Coins className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                        {reward.coinCost} moedas
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!reward.active || redeemingId === reward.id}
                        onClick={() => void handleRedeem(reward)}
                        className={`flex-1 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                          canAfford
                            ? 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                        }`}
                      >
                        {redeemingId === reward.id
                          ? 'Processando...'
                          : !customer
                            ? 'Cadastre-se para resgatar'
                            : canAfford
                              ? 'Resgatar produto'
                              : `Faltam ${reward.coinCost - customer.happyCoins} moedas`}
                      </button>

                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => void handleToggleReward(reward)}
                          className="px-3 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
                        >
                          {reward.active ? 'Pausar' : 'Ativar'}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Histórico de resgates do cliente */}
      {customer && redemptions.length > 0 && (
        <section aria-labelledby="redemptions-history" className="space-y-4">
          <h2
            id="redemptions-history"
            className="text-lg font-bold text-slate-900"
          >
            Seus Resgates Recentes
          </h2>
          <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
            {redemptions.map((item) => (
              <div
                key={item.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {item.rewardTitle}
                  </p>
                  <p className="text-xs text-slate-500 font-mono-tabular">
                    Cadastro {item.registrationNumber} · -{item.coinCost} Moedas Happy
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#0284C7]">
                  {item.status === 'pending'
                    ? 'Aguardando retirada na loja'
                    : item.status === 'delivered'
                      ? 'Retirado'
                      : 'Cancelado'}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Painel do lojista (exclusivo admin autenticado) */}
      {isAdmin && (
        <section
          aria-labelledby="admin-clube-heading"
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <ShieldCheck className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
            <h2
              id="admin-clube-heading"
              className="text-lg font-bold text-slate-900"
            >
              Painel do Lojista — Clube Happy
            </h2>
          </div>

          {adminStatus && (
            <p className="text-sm font-medium text-[#0284C7] bg-sky-50 border border-sky-200 rounded-xl px-4 py-2.5">
              {adminStatus}
            </p>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={(e) => void handleCreateReward(e)} className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900">
                Incluir produto para resgate
              </h3>
              <input
                type="text"
                placeholder="Nome do produto (ex: Capinha Silicone Premium)"
                value={newRewardTitle}
                onChange={(e) => setNewRewardTitle(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-2 focus:outline-[#0284C7]"
              />
              <textarea
                placeholder="Descrição breve do prêmio"
                value={newRewardDesc}
                onChange={(e) => setNewRewardDesc(e.target.value)}
                required
                rows={2}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-2 focus:outline-[#0284C7]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Categoria"
                  value={newRewardCat}
                  onChange={(e) => setNewRewardCat(e.target.value)}
                  required
                  className="px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-2 focus:outline-[#0284C7]"
                />
                <input
                  type="number"
                  min={1}
                  placeholder="Moedas"
                  value={newRewardCost}
                  onChange={(e) => setNewRewardCost(e.target.value)}
                  required
                  className="px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl font-mono-tabular focus:outline-2 focus:outline-[#0284C7]"
                />
              </div>
              <button
                type="submit"
                disabled={savingReward}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                {savingReward ? 'Salvando...' : 'Adicionar Prêmio'}
              </button>
            </form>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900">
                Creditar Moedas Happy por número de cadastro
              </h3>
              <form onSubmit={(e) => void handleLookupCustomer(e)} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ex: HS-104829"
                  value={lookupReg}
                  onChange={(e) => setLookupReg(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl font-mono-tabular focus:outline-2 focus:outline-[#0284C7]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl cursor-pointer"
                >
                  Buscar
                </button>
              </form>

              {foundCustomer && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-slate-900">
                      {foundCustomer.fullName}
                    </span>
                    <span className="font-mono-tabular font-semibold text-[#0284C7]">
                      {foundCustomer.happyCoins} moedas
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      value={coinsToCredit}
                      onChange={(e) => setCoinsToCredit(e.target.value)}
                      className="w-28 px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl font-mono-tabular"
                    />
                    <button
                      type="button"
                      onClick={() => void handleCreditCoins()}
                      className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl cursor-pointer"
                    >
                      Adicionar Moedas
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
