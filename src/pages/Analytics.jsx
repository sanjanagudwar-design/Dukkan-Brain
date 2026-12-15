import { useState } from 'react';
import { Brain, RefreshCw } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { buildRevenueSeries, formatINR } from '../lib/format';
import { generateBusinessPredictions, getStoreMetrics } from '../lib/store';

export default function Analytics({ store }) {
  const m = getStoreMetrics(store);
  const series30 = buildRevenueSeries(store.orders, 30);
  const [predictions, setPredictions] = useState(null);

  const handleGenerate = () => {
    setPredictions(generateBusinessPredictions(store));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight text-zinc-950 lg:text-4xl">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Business intelligence &amp; insights
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl bg-[#3D3D3D] p-6 text-white">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-300">
            Total Revenue
          </span>
          <div className="mt-4 text-3xl font-black tracking-tight">
            {formatINR(m.totalRevenue)}
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
            Avg Order Value
          </span>
          <div className="mt-4 text-3xl font-black tracking-tight text-zinc-950">
            {formatINR(m.avgOrderValue)}
          </div>
        </div>

        <div className="rounded-3xl bg-[#FF7B33] p-6 text-white">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-orange-100">
            Completion Rate
          </span>
          <div className="mt-4 text-3xl font-black tracking-tight">
            {m.completionRate}%
          </div>
          <p className="mt-1 text-xs text-orange-50">
            {m.completedOrders.length}/{store.orders.length}
          </p>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
            Product Count
          </span>
          <div className="mt-4 text-3xl font-black tracking-tight text-zinc-950">
            {store.products.length}
          </div>
        </div>
      </div>

      {/* Middle 2-Column Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6">
          <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            SALES — LAST 30 DAYS
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series30} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad30" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#FF6B00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  interval={4}
                  tick={{ fill: '#71717a', fontSize: 11 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  tickFormatter={(v) => `₹${v}`}
                />
                <Tooltip
                  formatter={(val) => [formatINR(val), 'Sales']}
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
                  fill="url(#revGrad30)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6">
          <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            TOP PRODUCTS
          </div>
          {m.topProducts.length === 0 ? (
            <div className="flex h-52 items-center justify-center text-sm text-zinc-400">
              No product data yet
            </div>
          ) : (
            <div className="space-y-3">
              {m.topProducts.map((item, idx) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-2xl bg-zinc-50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-orange-100 text-xs font-black text-[#FF6B00]">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-zinc-900">{item.name}</p>
                      <p className="text-xs text-zinc-400">{item.qty} units sold</p>
                    </div>
                  </div>
                  <span className="text-sm font-black text-zinc-950">
                    {formatINR(item.revenue)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Dark AI Predictions Card */}
      <div className="rounded-3xl bg-zinc-950 p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF6B00] text-white">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight">AI Predictions</h3>
              <p className="text-xs text-zinc-400">Powered by Dukan Brain</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Generate
          </button>
        </div>

        <div className="mt-5">
          {!predictions ? (
            <p className="text-sm text-zinc-400">
              Click &ldquo;Generate&rdquo; to get AI-powered business predictions
            </p>
          ) : (
            <ul className="space-y-2.5 text-sm text-zinc-200">
              {predictions.map((line, i) => (
                <li key={i} className="rounded-2xl bg-white/5 px-4 py-3 leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
