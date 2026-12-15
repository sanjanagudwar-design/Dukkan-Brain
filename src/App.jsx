import { useEffect, useState } from 'react';
import { Menu, Brain } from 'lucide-react';
import Sidebar, { NAV_ITEMS } from './components/Sidebar';
import VoiceAssistant from './components/VoiceAssistant';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Billing from './pages/Billing';
import Orders from './pages/Orders';
import Customers from './pages/Customers';
import Analytics from './pages/Analytics';
import LoginPreview from './pages/LoginPreview';
import {
  EMPTY_STORE,
  createDemoStore,
  loadStore,
  saveStore,
} from './lib/store';

function getRouteFromHash() {
  const clean = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const valid = NAV_ITEMS.some((item) => item.id === clean);
  return valid ? clean : 'dashboard';
}

export default function App() {
  const [store, setStore] = useState(() => loadStore());
  const [activePage, setActivePage] = useState(() => getRouteFromHash());
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  useEffect(() => {
    const onHashChange = () => setActivePage(getRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const current = NAV_ITEMS.find((n) => n.id === activePage);
    document.title = current ? `${current.label} | Dukan Brain` : 'Dukan Brain';
  }, [activePage]);

  const navigate = (pageId) => {
    window.location.hash = `#/${pageId}`;
    setActivePage(pageId);
  };

  if (loggedOut) {
    return <LoginPreview onSignIn={() => setLoggedOut(false)} />;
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
      // Deduct stock for inventory-linked items when order is placed.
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

  return (
    <div className="flex min-h-screen bg-[#fafafa] text-zinc-950">
      <Sidebar
        activePage={activePage}
        onNavigate={navigate}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        onLogout={() => setLoggedOut(true)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="no-print flex items-center justify-between border-b border-zinc-200 bg-black px-4 py-3 text-white lg:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF6B00]">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-black tracking-tight">DukaanBrain</span>
          </div>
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
          {activePage === 'dashboard' && (
            <Dashboard
              store={store}
              onNavigate={navigate}
              onLoadDemo={() => setStore(createDemoStore())}
              onResetStore={() => setStore(EMPTY_STORE)}
            />
          )}
          {activePage === 'inventory' && (
            <Inventory
              products={store.products}
              onSaveProduct={handleSaveProduct}
              onUpdateStock={handleUpdateStock}
              onDeleteProduct={handleDeleteProduct}
            />
          )}
          {activePage === 'billing' && (
            <Billing
              invoices={store.invoices}
              onCreateInvoice={handleCreateInvoice}
              onToggleStatus={handleToggleInvoiceStatus}
              onDeleteInvoice={handleDeleteInvoice}
            />
          )}
          {activePage === 'orders' && (
            <Orders
              orders={store.orders}
              products={store.products}
              customers={store.customers}
              onCreateOrder={handleCreateOrder}
              onUpdateStatus={handleUpdateOrderStatus}
              onDeleteOrder={handleDeleteOrder}
            />
          )}
          {activePage === 'customers' && (
            <Customers
              customers={store.customers}
              orders={store.orders}
              onSaveCustomer={handleSaveCustomer}
              onDeleteCustomer={handleDeleteCustomer}
            />
          )}
          {activePage === 'analytics' && <Analytics store={store} />}
        </main>
      </div>

      <VoiceAssistant store={store} onNavigate={navigate} />
    </div>
  );
}
