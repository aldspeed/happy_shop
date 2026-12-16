import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { CadastroTab } from './components/CadastroTab';
import { ClubeHappyTab } from './components/ClubeHappyTab';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { HomeTab } from './components/HomeTab';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WeeklyOffersTab } from './components/WeeklyOffersTab';
import {
  auth,
  db,
  formatAuthError,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from './lib/firebase';
import { CustomerProfile, StoreProduct, TabId } from './types';

function HappyShopApp() {
  const [activeTab, setActiveTab] = useState<TabId>('inicio');
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(
    null,
  );
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [customerLoading, setCustomerLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setCustomer(null);
      setCustomerLoading(false);
      return;
    }

    let cancelled = false;
    setCustomerLoading(true);
    const customerPath = `customers/${user.uid}`;

    const unsubscribe = onSnapshot(
      doc(db, 'customers', user.uid),
      async (snapshot) => {
        if (cancelled) return;
        if (snapshot.exists()) {
          setCustomer(snapshot.data() as CustomerProfile);
          setCustomerLoading(false);
          return;
        }

        // Se não existir pelo UID atual, busca automaticamente pelo e-mail da conta Gmail
        if (user.email) {
          try {
            const emailQuery = query(
              collection(db, 'customers'),
              where('email', '==', user.email.toLowerCase()),
              limit(1),
            );
            const emailSnap = await getDocs(emailQuery);
            if (!cancelled) {
              if (!emailSnap.empty) {
                setCustomer(emailSnap.docs[0].data() as CustomerProfile);
              } else {
                setCustomer(null);
              }
            }
          } catch (error) {
            if (!cancelled) {
              setCustomer(null);
            }
            console.error('Erro ao buscar cadastro por e-mail:', error);
          } finally {
            if (!cancelled) {
              setCustomerLoading(false);
            }
          }
        } else {
          setCustomer(null);
          setCustomerLoading(false);
        }
      },
      (error) => {
        setCustomerLoading(false);
        handleFirestoreError(error, OperationType.GET, customerPath);
      },
    );

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [authReady, user?.uid, user?.email, user?.emailVerified]);

  const handleSignIn = async (): Promise<{
    user: User | null;
    errorMessage?: string;
  }> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return { user: result.user };
    } catch (error) {
      console.error('Erro ao autenticar com Google:', error);
      return { user: null, errorMessage: formatAuthError(error) };
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setCustomer(null);
  };

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Header activeTab={activeTab} onSelectTab={handleTabChange} />

      <main className="flex-1">
        {activeTab === 'inicio' && (
          <HomeTab
            onNavigateTab={handleTabChange}
            onSelectProduct={setSelectedProduct}
          />
        )}
        {activeTab === 'ofertas' && (
          <WeeklyOffersTab
            onSelectProduct={setSelectedProduct}
            onNavigateTab={handleTabChange}
          />
        )}
        {activeTab === 'clube' && (
          <ClubeHappyTab
            user={user}
            authReady={authReady}
            customer={customer}
            onNavigateTab={handleTabChange}
            onSignIn={async () => {
              await handleSignIn();
            }}
          />
        )}
        {activeTab === 'cadastro' && (
          <CadastroTab
            user={user}
            customer={customer}
            customerLoading={customerLoading}
            onCustomerSaved={setCustomer}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            onNavigateTab={handleTabChange}
          />
        )}
      </main>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <HappyShopApp />
    </ErrorBoundary>
  );
}
