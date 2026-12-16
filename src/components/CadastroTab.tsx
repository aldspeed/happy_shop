import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { Check, Coins, Copy, LogOut, Save, UserCheck } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { CustomerProfile, TabId } from '../types';
import {
  formatCPF,
  formatPhoneBR,
  generateRegistrationNumber,
  isValidCPF,
  isValidEmail,
  isValidPhoneBR,
} from '../utils/validators';
import { BrandLogo } from './BrandLogo';

interface CadastroTabProps {
  user: User | null;
  customer: CustomerProfile | null;
  customerLoading: boolean;
  onCustomerSaved: (profile: CustomerProfile) => void;
  onSignIn: () => Promise<{ user: User | null; errorMessage?: string }>;
  onSignOut: () => Promise<void>;
  onNavigateTab: (tab: TabId) => void;
}

export const CadastroTab: React.FC<CadastroTabProps> = ({
  user,
  customer,
  customerLoading,
  onCustomerSaved,
  onSignIn,
  onSignOut,
  onNavigateTab,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [cpf, setCpf] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [connectingGoogle, setConnectingGoogle] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  // Puxa automaticamente todos os dados do cliente quando logado com conta Google/Gmail
  useEffect(() => {
    if (customer) {
      setFullName(customer.fullName);
      setEmail(customer.email || user?.email || '');
      setAddress(customer.address);
      setPhone(customer.phone);
      setCpf(customer.cpf);
      return;
    }

    if (user) {
      if (user.displayName && !fullName) {
        setFullName(user.displayName);
      }
      if (user.email && !email) {
        setEmail(user.email);
      }
    }
  }, [customer, user?.uid, user?.displayName, user?.email]);

  const handleGoogleConnect = async () => {
    setFormError(null);
    setFormSuccess(null);
    setConnectingGoogle(true);
    try {
      const { user: connectedUser, errorMessage } = await onSignIn();
      if (connectedUser) {
        if (connectedUser.displayName && !fullName) {
          setFullName(connectedUser.displayName);
        }
        if (connectedUser.email && !email) {
          setEmail(connectedUser.email);
        }
      } else if (errorMessage) {
        setFormError(errorMessage);
      }
    } finally {
      setConnectingGoogle(false);
    }
  };

  const handleCopyNumber = async () => {
    if (!customer) return;
    try {
      await navigator.clipboard.writeText(customer.registrationNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanAddress = address.trim();
    const cleanPhone = phone.trim();
    const cleanCpf = cpf.trim();

    if (cleanName.length < 3 || cleanName.length > 120) {
      setFormError('Informe seu nome completo (mínimo 3 caracteres).');
      return;
    }
    if (!isValidEmail(cleanEmail) || cleanEmail.length > 160) {
      setFormError('Informe um e-mail válido.');
      return;
    }
    if (cleanAddress.length < 5 || cleanAddress.length > 220) {
      setFormError('Informe seu endereço completo.');
      return;
    }
    if (!isValidPhoneBR(cleanPhone)) {
      setFormError('Informe um telefone ou WhatsApp válido com DDD.');
      return;
    }
    if (!customer && !isValidCPF(cleanCpf)) {
      setFormError('Informe um CPF válido com 11 dígitos.');
      return;
    }

    setSubmitting(true);
    try {
      let activeUser = user;
      if (!activeUser) {
        const signInResult = await onSignIn();
        activeUser = signInResult.user;
        if (!activeUser) {
          setFormError(
            signInResult.errorMessage ||
              'Conecte sua conta Google para salvar seu cadastro e manter seu código permanente.',
          );
          return;
        }
      }

      // Verifica no servidor se já existe cadastro pelo UID ou pelo e-mail Gmail antes de gravar
      const uidRef = doc(db, 'customers', activeUser.uid);
      const uidSnap = await getDoc(uidRef);

      let existingProfile: CustomerProfile | null = null;
      let existingDocId = activeUser.uid;

      if (uidSnap.exists()) {
        existingProfile = uidSnap.data() as CustomerProfile;
      } else if (activeUser.email) {
        const emailQ = query(
          collection(db, 'customers'),
          where('email', '==', activeUser.email.toLowerCase()),
          limit(1),
        );
        const emailSnap = await getDocs(emailQ);
        if (!emailSnap.empty) {
          existingProfile = emailSnap.docs[0].data() as CustomerProfile;
          existingDocId = emailSnap.docs[0].id;
        }
      }

      if (existingProfile) {
        const targetRef = doc(db, 'customers', existingDocId);
        try {
          await updateDoc(targetRef, {
            fullName: cleanName.slice(0, 120),
            email: cleanEmail.slice(0, 160),
            address: cleanAddress.slice(0, 220),
            phone: cleanPhone.slice(0, 20),
            updatedAt: serverTimestamp(),
          });
          onCustomerSaved({
            ...existingProfile,
            fullName: cleanName.slice(0, 120),
            email: cleanEmail.slice(0, 160),
            address: cleanAddress.slice(0, 220),
            phone: cleanPhone.slice(0, 20),
          });
          setFormSuccess(
            `Dados atualizados! Seu código permanente vinculado ao CPF ${existingProfile.cpf} é ${existingProfile.registrationNumber}.`,
          );
        } catch (error) {
          setFormError(
            'Não foi possível atualizar seu cadastro no momento. Tente novamente.',
          );
          handleFirestoreError(
            error,
            OperationType.UPDATE,
            `customers/${existingDocId}`,
          );
        }
      } else {
        const regNumber = generateRegistrationNumber(cleanCpf);
        const newProfile: CustomerProfile = {
          uid: activeUser.uid,
          fullName: cleanName.slice(0, 120),
          email: cleanEmail.slice(0, 160),
          address: cleanAddress.slice(0, 220),
          phone: cleanPhone.slice(0, 20),
          cpf: cleanCpf.slice(0, 14),
          registrationNumber: regNumber,
          happyCoins: 0,
        };

        try {
          await setDoc(uidRef, {
            ...newProfile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          onCustomerSaved(newProfile);
          setFormSuccess(
            `Cadastro concluído! Seu número permanente vinculado ao CPF é ${regNumber}.`,
          );
        } catch (error) {
          setFormError(
            'Não foi possível salvar seu cadastro. Verifique os dados informados e tente novamente.',
          );
          handleFirestoreError(
            error,
            OperationType.CREATE,
            `customers/${activeUser.uid}`,
          );
        }
      }
    } catch (error) {
      console.error('Erro no envio do cadastro:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Cabeçalho da aba com logo */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-3">
          <BrandLogo size="sm" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Cadastro de Cliente
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
            Preencha seus dados para gerar seu número permanente vinculado ao CPF e acumular Moedas Happy em suas compras na loja.
          </p>
        </div>

        {user ? (
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="text-xs text-slate-600 truncate max-w-[200px]">
              Conectado: {user.email}
            </span>
            <button
              type="button"
              onClick={() => void onSignOut()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              Sair
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={connectingGoogle}
            onClick={() => void handleGoogleConnect()}
            className="self-start sm:self-auto inline-flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>
              {connectingGoogle ? 'Conectando...' : 'Cadastrar com conta Google'}
            </span>
          </button>
        )}
      </div>

      {/* Destaque de login/cadastro com conta Google quando desconectado */}
      {!user && (
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-slate-900">
              Conecte sua conta Gmail para cadastrar ou puxar seus dados
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Ao entrar com sua conta Google, seus dados cadastrais, código vinculado ao CPF e saldo de Moedas Happy são carregados automaticamente e mantidos salvos mesmo ao fechar o app.
            </p>
          </div>
          <button
            type="button"
            disabled={connectingGoogle}
            onClick={() => void handleGoogleConnect()}
            className="inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <span>{connectingGoogle ? 'Conectando...' : 'Entrar com conta Google'}</span>
          </button>
        </div>
      )}

      {user && !customer && !customerLoading && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 text-sm text-emerald-900">
          Conta Google conectada ({user.email}). Complete os campos abaixo e clique em{' '}
          <span className="font-semibold">Concluir Cadastro e Gerar Número</span> para vincular seu CPF.
        </div>
      )}

      {customerLoading && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-600">
          Carregando seus dados cadastrais...
        </div>
      )}

      {/* Cartão Permanente de Número de Cadastro vinculado ao CPF */}
      {customer && (
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400">
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span>Cadastro Permanente Ativo · CPF {customer.cpf}</span>
            </div>
            <p className="text-xs text-slate-400">
              Número de cadastro para acúmulo de Moedas Happy
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold tracking-wide font-mono-tabular text-white">
              {customer.registrationNumber}
            </p>
          </div>

          <button
            type="button"
            onClick={() => void handleCopyNumber()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Número copiado
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copiar número
              </>
            )}
          </button>
        </div>
      )}

      {/* Formulário de Cadastro */}
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5"
      >
        {formError && (
          <div
            role="alert"
            className="p-3.5 text-sm text-rose-900 bg-rose-50 border border-rose-200 rounded-xl"
          >
            {formError}
          </div>
        )}
        {formSuccess && (
          <div
            role="status"
            className="p-3.5 text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl"
          >
            {formSuccess}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="cadastro-nome"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Nome completo
            </label>
            <input
              id="cadastro-nome"
              type="text"
              required
              maxLength={120}
              placeholder="Ex: Maria Clara Oliveira"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-[#0284C7]"
            />
          </div>

          <div>
            <label
              htmlFor="cadastro-email"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              E-mail
            </label>
            <input
              id="cadastro-email"
              type="email"
              required
              maxLength={160}
              placeholder="seuemail@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-[#0284C7]"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="cadastro-endereco"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Endereço completo
            </label>
            <input
              id="cadastro-endereco"
              type="text"
              required
              maxLength={220}
              placeholder="Rua, número, complemento, bairro e cidade"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-[#0284C7]"
            />
          </div>

          <div>
            <label
              htmlFor="cadastro-telefone"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Telefone / WhatsApp
            </label>
            <input
              id="cadastro-telefone"
              type="tel"
              required
              maxLength={20}
              placeholder="(11) 99999-9999"
              value={phone}
              onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
              className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono-tabular placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-[#0284C7]"
            />
          </div>

          <div>
            <label
              htmlFor="cadastro-cpf"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              CPF
            </label>
            <input
              id="cadastro-cpf"
              type="text"
              required
              maxLength={14}
              disabled={Boolean(customer)}
              placeholder="000.000.000-00"
              value={cpf}
              onChange={(e) => setCpf(formatCPF(e.target.value))}
              className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono-tabular placeholder:text-slate-400 disabled:opacity-60 focus:bg-white focus:outline-2 focus:outline-[#0284C7]"
            />
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500 leading-relaxed">
            {customer
              ? 'Seu CPF e número de cadastro são permanentes. Sua conta Google permanece conectada mesmo após fechar o app.'
              : 'Seu número de cadastro será gerado de forma permanente e vinculado ao seu CPF e e-mail.'}
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            {submitting
              ? 'Salvando...'
              : customer
                ? 'Atualizar Dados'
                : user
                  ? 'Concluir Cadastro e Gerar Número'
                  : 'Cadastrar com Google e Gerar Número'}
          </button>
        </div>
      </form>

      {/* Campo de Saldo de Moedas Happy no final da aba após o cadastro */}
      {customer && (
        <section
          aria-labelledby="saldo-moedas-heading"
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0284C7]">
                <Coins className="w-4 h-4 text-amber-500" aria-hidden="true" />
                <span>Programa de Fidelidade Happy Shop</span>
              </div>
              <h2
                id="saldo-moedas-heading"
                className="text-xl font-bold text-slate-900"
              >
                Saldo de Moedas Happy
              </h2>
              <p className="text-sm text-slate-600">
                Informe o número{' '}
                <span className="font-mono-tabular font-semibold text-slate-900">
                  {customer.registrationNumber}
                </span>{' '}
                no caixa da loja para somar novas moedas.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div>
                <label
                  htmlFor="campo-saldo-moedas"
                  className="block text-xs font-semibold text-slate-500 mb-1"
                >
                  Saldo atual
                </label>
                <input
                  id="campo-saldo-moedas"
                  type="text"
                  readOnly
                  value={`${customer.happyCoins} Moedas Happy`}
                  className="w-48 px-4 py-3 text-base font-extrabold text-[#0284C7] bg-sky-50 border border-sky-200 rounded-xl font-mono-tabular text-center"
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigateTab('clube')}
                className="self-end px-4 py-3 text-xs sm:text-sm font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ir para Clube Happy
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
