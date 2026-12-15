import { useState } from 'react';
import {
  IndianRupee,
  TrendingUp,
  Package,
  Users,
  CreditCard,
  AlertTriangle,
  Sparkles,
  RotateCcw,
  Bell,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { buildRevenueSeries, formatDisplayDate, formatINR } from '../lib/format';
import { getStoreMetrics } from '../lib/store';

const STATUS_COLORS = {
  Completed: '#FF6B00',
  Delivered: '#10b981',
  Processing: '#3b82f6',
  Confirmed: '#8b5cf6',
  Pending: '#f59e0b',
  Cancelled: '#a1a1aa',
};

export default function Dashboard({
  store,
  onNavigate,
  onLoadDemo,
  onResetStore,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const m = getStoreMetrics(store);
  const series = buildRevenueSeries(store.orders, 7);
  const recentOrders = [...store.orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);
  const pendingUdhaariTop = m.pendingUdhaari.slice(0, 5);

  const isEmpty =
    store.products.length === 0 &&
    store.orders.length === 0 &&
    store.customers.length === 0 &&
    store.invoices.length === 0 &&
    (store.udhaari || []).length === 0;

  const alertCount = m.lowStockProducts.length + m.pendingUdhaari.length;
  const donutData =
    m.orderStatusBreakdown.length > 0
      ? m.orderStatusBreakdown
      : [{ name: 'No Orders', value: 1 }];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-950 lg:text-4xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-zinc-500">Your business at a glance</p>
        </div>

        <div className="relative flex items-center gap-2">
          {isEmpty ? (
            <button
              type="button"
              onClick={onLoadDemo}
              className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition hover:border-[#FF6B00] hover:text-[#FF6B00]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" />
              Load Sample Data
            </button>
          ) : (
            <button
              type="button"
              onClick={onResetStore}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Data
            </button>
          )}

          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            className="relative flex h-9 w-9 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-950"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {alertCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF6B00] px-1 text-[10px] font-bold text-white">
                {alertCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute top-11 right-0 z-30 w-72 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl">
              <p className="text-xs font-black uppercase tracking-widest text-zinc-400">
                Alerts ({alertCount})
              </p>
              {alertCount === 0 ? (
                <p className="mt-3 text-xs text-zinc-500">
                  Everything looks healthy — no alerts right now.
                </p>
              ) : (
                <div className="mt-3 space-y-2 text-xs">
                  {m.lowStockProducts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onNavigate('inventory');
                      }}
                      className="flex w-full items-center justify-between rounded-xl bg-amber-50 px-3 py-2 text-left font-semibold text-amber-800 hover:bg-amber-100"
                    >
                      <span>{m.lowStockProducts.length} low stock product(s)</span>
                      <span>View →</span>
                    </button>
                  )}
                  {m.pendingUdhaari.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onNavigate('udhaari');
                      }}
                      className="flex w-full items-center justify-between rounded-xl bg-red-50 px-3 py-2 text-left font-semibold text-red-700 hover:bg-red-100"
                    >
                      <span>
                        {m.pendingUdhaari.length} pending udhaari (
                        {formatINR(m.pendingUdhaariAmount)})
                      </span>
                      <span>View →</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {/* Today's Revenue (Dark Charcoal) */}
        <div className="rounded-3xl bg-[#3D3D3D] p-5 text-white shadow-sm">
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-300">
              TODAY&apos;S REVENUE
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/15">
              <IndianRupee className="h-4 w-4 text-white" />
            </div>
          </div>
          <div className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
            {formatINR(m.todayRevenue)}
          </div>
          <p className="mt-2 text-xs text-zinc-300">
            {m.todayOrders.length} orders today
          </p>
        </div>

        {/* Total Revenue (Vivid Orange) */}
        <div className="rounded-3xl bg-[#FF7B33] p-5 text-white shadow-sm">
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-orange-100">
              TOTAL REVENUE
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/20">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
          </div>
          <div className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
            {formatINR(m.totalRevenue)}
          </div>
          <p className="mt-2 text-xs text-orange-50">
            {m.activeOrders.length} total orders
          </p>
        </div>

        {/* Products / Low Stock */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-2xs">
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
              PRODUCTS
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00]">
              <Package className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">
            {store.products.length}
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            {m.lowStockProducts.length} low stock
          </p>
        </div>

        {/* Pending Udhaari */}
        <button
          type="button"
          onClick={() => onNavigate('udhaari')}
          className="rounded-3xl border border-zinc-200 bg-white p-5 text-left shadow-2xs transition hover:border-orange-200"
        >
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
              PENDING UDHAARI
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00]">
              <CreditCard className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">
            {formatINR(m.pendingUdhaariAmount)}
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            {m.pendingUdhaari.length} pending
          </p>
        </button>

        {/* Customers */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-2xs">
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
              CUSTOMERS
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00]">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">
            {store.customers.length}
          </div>
          <p className="mt-2 text-xs text-zinc-500">All time</p>
        </div>
      </div>

      {/* Revenue Chart + Order Status Donut */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs lg:col-span-2">
          <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            REVENUE — LAST 7 DAYS
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad7" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#FF6B00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 12 }}
                  tickFormatter={(v) => `₹${v}`}
                  domain={[0, (max) => Math.max(4, Math.ceil(max * 1.15))]}
                />
                <Tooltip
                  formatter={(val) => [formatINR(val), 'Revenue']}
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #e4e4e7',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#FF6B00"
                  strokeWidth={2.5}
                  fill="url(#revGrad7)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status Donut */}
        <div className="flex flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs">
          <div className="mb-2 text-sm font-black tracking-tight text-zinc-900">
            Order Status
          </div>
          <div className="relative h-52 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={56}
                  outerRadius={80}
                  paddingAngle={m.orderStatusBreakdown.length > 1 ? 3 : 0}
                  stroke="none"
                >
                  {donutData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={
                        entry.name === 'No Orders'
                          ? '#ea580c'
                          : STATUS_COLORS[entry.name] || '#FF6B00'
                      }
                    />
                  ))}
                </Pie>
                {m.orderStatusBreakdown.length > 0 && (
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #e4e4e7',
                      fontSize: '12px',
                    }}
                  />
                )}
              </PieChart>
            </ResponsiveContainer>
          </div>
          {m.orderStatusBreakdown.length > 0 ? (
            <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] font-semibold text-zinc-600">
              {m.orderStatusBreakdown.map((entry) => (
                <span key={entry.name} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: STATUS_COLORS[entry.name] || '#FF6B00',
                    }}
                  />
                  {entry.name} ({entry.value})
                </span>
              ))}
            </div>
          ) : (
            <p className="text-center text-xs text-zinc-400">No orders yet</p>
          )}
        </div>
      </div>

      {/* Bottom 3-Column Section */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Pending Udhaari */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs">
          <div className="mb-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              <CreditCard className="h-3.5 w-3.5 text-red-500" />
              Pending Udhaari
            </span>
            <button
              type="button"
              onClick={() => onNavigate('udhaari')}
              className="text-xs font-semibold text-[#FF6B00] hover:underline"
            >
              View All
            </button>
          </div>

          {pendingUdhaariTop.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-400">
              No pending udhaari
            </div>
          ) : (
            <div className="divide-y divide-zinc-100">
              {pendingUdhaariTop.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-bold text-zinc-900">
                      {entry.customerName}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {entry.dueDate || formatDisplayDate(entry.createdAt)}
                    </p>
                  </div>
                  <span className="text-sm font-black text-red-600">
                    {formatINR(entry.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Orders */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              RECENT ORDERS
            </span>
            <button
              type="button"
              onClick={() => onNavigate('orders')}
              className="text-xs font-semibold text-[#FF6B00] hover:underline"
            >
              View All
            </button>
          </div>

          {recentOrders.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-400">
              No orders yet
            </div>
          ) : (
            <div className="divide-y divide-zinc-100">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-bold text-zinc-900">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {order.orderNumber} · {formatDisplayDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-zinc-900">
                      {formatINR(order.total)}
                    </p>
                    <span className="inline-block rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-600">
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock Alerts */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              LOW STOCK ALERTS
            </span>
            <button
              type="button"
              onClick={() => onNavigate('inventory')}
              className="text-xs font-semibold text-[#FF6B00] hover:underline"
            >
              Manage
            </button>
          </div>

          {m.lowStockProducts.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-400">
              All stock levels are healthy
            </div>
          ) : (
            <div className="divide-y divide-zinc-100">
              {m.lowStockProducts.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-2.5">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                    <div>
                      <p className="text-sm font-bold text-zinc-900">{item.name}</p>
                      <p className="text-xs text-zinc-400">
                        Alert at {item.lowAlert} {item.unit}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                    {item.stock} {item.unit} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
