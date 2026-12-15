import {
  IndianRupee,
  TrendingUp,
  Package,
  Users,
  AlertTriangle,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { buildRevenueSeries, formatDisplayDate, formatINR } from '../lib/format';
import { getStoreMetrics } from '../lib/store';

export default function Dashboard({
  store,
  onNavigate,
  onLoadDemo,
  onResetStore,
}) {
  const m = getStoreMetrics(store);
  const series = buildRevenueSeries(store.orders, 7);
  const recentOrders = [...store.orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);
  const isEmpty =
    store.products.length === 0 &&
    store.orders.length === 0 &&
    store.customers.length === 0 &&
    store.invoices.length === 0;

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

        <div className="flex items-center gap-2">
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
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Today's Revenue (Dark Charcoal) */}
        <div className="rounded-3xl bg-[#3D3D3D] p-6 text-white shadow-sm">
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-300">
              TODAY&apos;S REVENUE
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15">
              <IndianRupee className="h-4 w-4 text-white" />
            </div>
          </div>
          <div className="mt-4 text-3xl font-black tracking-tight">
            {formatINR(m.todayRevenue)}
          </div>
          <p className="mt-2 text-xs text-zinc-300">
            {m.todayOrders.length} orders today
          </p>
        </div>

        {/* Total Revenue (Vivid Orange) */}
        <div className="rounded-3xl bg-[#FF7B33] p-6 text-white shadow-sm">
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-orange-100">
              TOTAL REVENUE
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
          </div>
          <div className="mt-4 text-3xl font-black tracking-tight">
            {formatINR(m.totalRevenue)}
          </div>
          <p className="mt-2 text-xs text-orange-50">
            {m.activeOrders.length} total orders
          </p>
        </div>

        {/* Products */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs">
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
              PRODUCTS
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00]">
              <Package className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 text-3xl font-black tracking-tight text-zinc-950">
            {store.products.length}
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            {m.lowStockProducts.length} low stock
          </p>
        </div>

        {/* Customers */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs">
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
              CUSTOMERS
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00]">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 text-3xl font-black tracking-tight text-zinc-950">
            {store.customers.length}
          </div>
          <p className="mt-2 text-xs text-zinc-500">All time</p>
        </div>
      </div>

      {/* 7-Day Revenue Chart */}
      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs">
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

      {/* Bottom 2-Column Section */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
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
