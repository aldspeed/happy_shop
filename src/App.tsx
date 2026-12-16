import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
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
  ensureAuthPersistence,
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
      return;
    }

    const customerPath = `customers/${user.uid}`;
    const unsubscribe = onSnapshot(
      doc(db, 'customers', user.uid),
      (snapshot) => {
        if (snapshot.exists()) {
          setCustomer(snapshot.data() as CustomerProfile);
        } else {
          setCustomer(null);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, customerPath);
      },
    );

    return unsubscribe;
  }, [authReady, user?.uid, user?.emailVerified]);

  const handleSignIn = async (): Promise<User | null> => {
    try {
      await ensureAuthPersistence();
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error) {
      console.error('Erro ao autenticar com Google:', error);
      return null;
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
