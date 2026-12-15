import { useEffect, useState } from 'react';
import { Menu, Brain } from 'lucide-react';
import Sidebar, { NAV_ITEMS } from './components/Sidebar';
import VoiceAssistant from './components/VoiceAssistant';
import QuickActions from './components/QuickActions';
import LoadingScreen from './components/LoadingScreen';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import PlatformTour from './pages/PlatformTour';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Billing from './pages/Billing';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Udhaari from './pages/Udhaari';
import Analytics from './pages/Analytics';
import {
  EMPTY_STORE,
  createDemoStore,
  loadStore,
  saveStore,
} from './lib/store';

const AUTH_KEY = 'dukaan_brain_session_v1';

function loadSession() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function getRouteFromHash() {
  const clean = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (!clean || clean === 'home') return 'home';
  if (clean === 'login') return 'login';
  if (clean === 'tour' || clean === 'demo') return 'tour';
  const valid = NAV_ITEMS.some((item) => item.id === clean);
  return valid ? clean : 'home';
}

export default function App() {
  const [booting, setBooting] = useState(true);
  const [session, setSession] = useState(() => loadSession());
  const [store, setStore] = useState(() => loadStore());
  const [route, setRoute] = useState(() => getRouteFromHash());
  const [pendingRoute, setPendingRoute] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalSignals, setModalSignals] = useState({
    inventory: 0,
    billing: 0,
    orders: 0,
    customers: 0,
    udhaari: 0,
  });

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 850);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route === 'home') {
      document.title = 'Dukan Brain';
    } else if (route === 'login') {
      document.title = 'Sign In | Dukan Brain';
    } else if (route === 'tour') {
      document.title = 'Platform Tour & Demo | Dukan Brain';
    } else {
      const current = NAV_ITEMS.find((n) => n.id === route);
      document.title = current ? `${current.label} | Dukan Brain` : 'Dukan Brain';
    }
  }, [route]);

  const navigate = (nextRoute) => {
    const targetHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    window.location.hash = targetHash;
    setRoute(nextRoute);
  };

  const handleQuickAction = (pageId) => {
    navigate(pageId);
    setModalSignals((prev) => ({
      ...prev,
      [pageId]: (prev[pageId] || 0) + 1,
    }));
  };

  const handleOpenApp = () => {
    if (session) {
      navigate('dashboard');
    } else {
      setPendingRoute('dashboard');
      navigate('login');
    }
  };

  const handleSignIn = (userSession) => {
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(userSession));
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    setSession(userSession);
    navigate(pendingRoute || 'dashboard');
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch {
      // Ignore storage errors.
    }
    setSession(null);
    setPendingRoute('dashboard');
    navigate('login');
  };

  const handleStartDemo = (targetPage = 'dashboard') => {
    const demoSession = {
      email: 'demo@dukanbrain.app',
      signedInAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(demoSession));
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    setSession(demoSession);
    if (
      store.products.length === 0 &&
      store.orders.length === 0 &&
      store.customers.length === 0 &&
      (store.udhaari || []).length === 0
    ) {
      setStore(createDemoStore());
    }
    navigate(targetPage);
  };

  if (booting) {
    return <LoadingScreen />;
  }

  if (route === 'home') {
    return (
      <LandingPage
        isAuthenticated={Boolean(session)}
        onOpenApp={handleOpenApp}
        onOpenTour={() => navigate('tour')}
      />
    );
  }

  if (route === 'tour') {
    return (
      <PlatformTour
        onStartDemo={handleStartDemo}
        onGoLogin={() => navigate('login')}
        onBackHome={() => navigate('home')}
      />
    );
  }

  if (route === 'login' || !session) {
    return (
      <LoginPage
        onSignIn={handleSignIn}
        onBackHome={() => navigate('home')}
      />
    );
  }

  const handleSaveProduct = (product) => {
    setStore((prev) => {
      const exists = prev.products.some((p) => p.id === product.id);
      return {
        ...prev,
        products: exists
          ? prev.products.map((p) => (p.id === product.id ? product : p))
          : [product, ...prev.products],
      };
    });
  };

  const handleUpdateStock = (productId, delta) => {
    setStore((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId
          ? { ...p, stock: Math.max(0, (Number(p.stock) || 0) + delta) }
          : p
      ),
    }));
  };

  const handleDeleteProduct = (productId) => {
    setStore((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  };

  const handleCreateInvoice = (invoice) => {
    setStore((prev) => ({
      ...prev,
      invoices: [invoice, ...prev.invoices],
    }));
  };

  const handleToggleInvoiceStatus = (invoiceId) => {
    setStore((prev) => ({
      ...prev,
      invoices: prev.invoices.map((inv) =>
        inv.id === invoiceId
          ? { ...inv, status: inv.status === 'Paid' ? 'Pending' : 'Paid' }
          : inv
      ),
    }));
  };

  const handleDeleteInvoice = (invoiceId) => {
    setStore((prev) => ({
      ...prev,
      invoices: prev.invoices.filter((inv) => inv.id !== invoiceId),
    }));
  };

  const handleCreateOrder = (order) => {
    setStore((prev) => {
      const deducted = prev.products.map((p) => {
        const match = order.items.find((it) => it.productId === p.id);
        if (!match) return p;
        return {
          ...p,
          stock: Math.max(0, (Number(p.stock) || 0) - (Number(match.qty) || 0)),
        };
      });
      return {
        ...prev,
        products: deducted,
        orders: [order, ...prev.orders],
      };
    });
  };

  const handleUpdateOrderStatus = (orderId, status) => {
    setStore((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
  };

  const handleDeleteOrder = (orderId) => {
    setStore((prev) => ({
      ...prev,
      orders: prev.orders.filter((o) => o.id !== orderId),
    }));
  };

  const handleSaveCustomer = (customer) => {
    setStore((prev) => {
      const exists = prev.customers.some((c) => c.id === customer.id);
      return {
        ...prev,
        customers: exists
          ? prev.customers.map((c) => (c.id === customer.id ? customer : c))
          : [customer, ...prev.customers],
      };
    });
  };

  const handleDeleteCustomer = (customerId) => {
    setStore((prev) => ({
      ...prev,
      customers: prev.customers.filter((c) => c.id !== customerId),
    }));
  };

  const handleCreateUdhaari = (entry) => {
    setStore((prev) => ({
      ...prev,
      udhaari: [entry, ...(prev.udhaari || [])],
    }));
  };

  const handleToggleUdhaariStatus = (entryId) => {
    setStore((prev) => ({
      ...prev,
      udhaari: (prev.udhaari || []).map((u) =>
        u.id === entryId
          ? { ...u, status: u.status === 'Settled' ? 'Pending' : 'Settled' }
          : u
      ),
    }));
  };

  const handleDeleteUdhaari = (entryId) => {
    setStore((prev) => ({
      ...prev,
      udhaari: (prev.udhaari || []).filter((u) => u.id !== entryId),
    }));
  };

  return (
    <div className="flex min-h-screen bg-[#fafafa] text-zinc-950">
      <Sidebar
        activePage={route}
        onNavigate={navigate}
        onGoHome={() => navigate('home')}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        onLogout={handleLogout}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="no-print flex items-center justify-between border-b border-zinc-200 bg-black px-4 py-3 text-white lg:hidden">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF6B00]">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-black tracking-tight">DukaanBrain</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-xl p-2 text-zinc-300 hover:bg-zinc-900"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-5 sm:p-8 lg:p-10">
          {route === 'dashboard' && (
            <Dashboard
              store={store}
              onNavigate={navigate}
              onLoadDemo={() => setStore(createDemoStore())}
              onResetStore={() => setStore(EMPTY_STORE)}
            />
          )}
          {route === 'inventory' && (
            <Inventory
              products={store.products}
              openModalSignal={modalSignals.inventory}
              onSaveProduct={handleSaveProduct}
              onUpdateStock={handleUpdateStock}
              onDeleteProduct={handleDeleteProduct}
            />
          )}
          {route === 'billing' && (
            <Billing
              invoices={store.invoices}
              openModalSignal={modalSignals.billing}
              onCreateInvoice={handleCreateInvoice}
              onToggleStatus={handleToggleInvoiceStatus}
              onDeleteInvoice={handleDeleteInvoice}
            />
          )}
          {route === 'orders' && (
            <Orders
              orders={store.orders}
              products={store.products}
              customers={store.customers}
              openModalSignal={modalSignals.orders}
              onCreateOrder={handleCreateOrder}
              onUpdateStatus={handleUpdateOrderStatus}
              onDeleteOrder={handleDeleteOrder}
            />
          )}
          {route === 'customers' && (
            <Customers
              customers={store.customers}
              orders={store.orders}
              openModalSignal={modalSignals.customers}
              onSaveCustomer={handleSaveCustomer}
              onDeleteCustomer={handleDeleteCustomer}
            />
          )}
          {route === 'udhaari' && (
            <Udhaari
              udhaari={store.udhaari || []}
              customers={store.customers}
              openModalSignal={modalSignals.udhaari}
              onCreateUdhaari={handleCreateUdhaari}
              onToggleStatus={handleToggleUdhaariStatus}
              onDeleteUdhaari={handleDeleteUdhaari}
            />
          )}
          {route === 'analytics' && <Analytics store={store} />}
        </main>
      </div>

      <QuickActions onTriggerAction={handleQuickAction} />
      <VoiceAssistant store={store} onNavigate={navigate} />
    </div>
  );
}
