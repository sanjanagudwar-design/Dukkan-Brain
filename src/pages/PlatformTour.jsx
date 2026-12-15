import { useState } from 'react';
import {
  Brain,
  ArrowLeft,
  ArrowRight,
  LayoutDashboard,
  Package,
  FileText,
  ShoppingCart,
  CreditCard,
  Users,
  BarChart3,
  Mic,
  Plus,
  CheckCircle2,
  Play,
  Sparkles,
} from 'lucide-react';

const TOUR_STEPS = [
  {
    id: 'dashboard',
    step: '01',
    title: 'Smart Dashboard & Real-Time KPIs',
    subtitle: 'Your entire dukan at a glance in one clean command center.',
    icon: LayoutDashboard,
    badge: 'Command Center',
    description:
      'Track Today’s Revenue, Total Revenue, Product catalog & low-stock counts, Pending Udhaari credit, and Customer count in real time—alongside a 7-day revenue area chart, Order Status donut chart, Recent Orders, and Notification alerts.',
    highlights: [
      '5 live KPI cards (Today Revenue, Total Revenue, Products, Pending Udhaari, Customers)',
      'Interactive 7-day revenue trend chart + Order Status breakdown donut',
      'Instant Low Stock & Pending Udhaari alert feeds + top-right notification bell',
      'One-click Load Sample Data to explore populated metrics immediately',
    ],
    preview: {
      cards: [
        { label: "TODAY'S REVENUE", value: '₹924', sub: '1 order today', dark: true },
        { label: 'TOTAL REVENUE', value: '₹4,317', sub: '4 total orders', orange: true },
        { label: 'PENDING UDHAARI', value: '₹1,700', sub: '2 pending' },
      ],
    },
  },
  {
    id: 'inventory',
    step: '02',
    title: 'Inventory Control & Stock Alerts',
    subtitle: 'Never run out of fast-moving items during peak shop hours.',
    icon: Package,
    badge: 'Catalog & Stock',
    description:
      'Manage every SKU with selling price, cost price, unit (pcs, kg, liters, meters, boxes, packets), and custom low-stock alert thresholds. Adjust stock counts in one tap or let Orders deduct inventory automatically.',
    highlights: [
      'Search products instantly by name, category, or SKU',
      'Quick +/- stock steppers directly in the inventory table',
      'Automatic low-stock warning badges when stock hits your alert threshold',
      'Supports 6 retail measurement units (pcs, kg, liters, meters, boxes, packets)',
    ],
    preview: {
      cards: [
        { label: 'AASHIRVAAD ATTA 5KG', value: '₹285', sub: '24 packets in stock' },
        { label: 'SUNFLOWER OIL 1L', value: '₹155', sub: '6 liters · Low Alert!', orange: true },
        { label: 'AMUL BUTTER 500G', value: '₹275', sub: '4 boxes · Low Alert!', dark: true },
      ],
    },
  },
  {
    id: 'billing',
    step: '03',
    title: 'GST Billing & Printable Invoices',
    subtitle: 'Create itemized GST invoices in seconds and print clean receipts.',
    icon: FileText,
    badge: 'Invoicing',
    description:
      'Add customer details, build multi-item bills with quantity & rate, customize GST % and ₹ discounts with live totals, toggle Paid/Pending payment status, and print formatted GST invoices straight from the browser.',
    highlights: [
      'Total Invoiced, Paid, and Pending summary cards at the top',
      'Live Subtotal, GST %, Discount (₹), and Net Total calculation',
      'One-click Paid / Pending status toggle',
      'Clean print-ready GST invoice modal using browser Print / Save as PDF',
    ],
    preview: {
      cards: [
        { label: 'TOTAL INVOICED', value: '₹2,132', sub: '2 invoices' },
        { label: 'PAID', value: '₹924', sub: 'INV-2026-001', orange: true },
        { label: 'PENDING', value: '₹1,208', sub: 'INV-2026-002', dark: true },
      ],
    },
  },
  {
    id: 'orders',
    step: '04',
    title: 'End-to-End Order Tracking',
    subtitle: 'From customer order placement to delivery with automatic stock updates.',
    icon: ShoppingCart,
    badge: 'Fulfillment',
    description:
      'Create orders with customer autocomplete and inventory-linked product dropdowns. Placing an order automatically deducts item quantities from Inventory and supports Cash, UPI, Card, and Credit payment tracking.',
    highlights: [
      'Customer autocomplete powered by your Customers directory',
      'Product picker pulls live selling prices & auto-deducts inventory stock',
      'Filter & update status across Pending, Confirmed, Processing, Completed, Delivered, Cancelled',
      'Tracks payment methods: Cash, UPI, Card, and Credit',
    ],
    preview: {
      cards: [
        { label: 'ORD-1001 · UPI', value: '₹924', sub: 'Completed · Rajesh Sharma', orange: true },
        { label: 'ORD-1002 · CASH', value: '₹1,208', sub: 'Delivered · Priya Deshmukh' },
        { label: 'ORD-1003 · CREDIT', value: '₹1,208', sub: 'Pending · Sneha Joshi', dark: true },
      ],
    },
  },
  {
    id: 'udhaari',
    step: '05',
    title: 'Udhaari (Khata) Credit Ledger',
    subtitle: 'Keep every rupee of customer credit organized and recoverable.',
    icon: CreditCard,
    badge: 'Khata Book',
    description:
      'Record customer udhaari balances with due dates, phone numbers, and item notes. Pending balances surface automatically on your Dashboard and Notification Bell so no payment is ever forgotten.',
    highlights: [
      'Total Udhaari, Pending Udhaari, and Settled summary cards',
      'Customer autocomplete auto-fills saved phone numbers',
      'One-click Mark Settled / Mark Pending status switch',
      'Dashboard Pending Udhaari feed highlights top open balances',
    ],
    preview: {
      cards: [
        { label: 'SNEHA JOSHI', value: '₹1,150', sub: 'Pending · Monthly groceries', dark: true },
        { label: 'POOJA SINGH', value: '₹550', sub: 'Pending · Dairy & oil', orange: true },
        { label: 'RAJESH SHARMA', value: '₹800', sub: 'Settled via UPI' },
      ],
    },
  },
  {
    id: 'customers',
    step: '06',
    title: 'Customer CRM & Analytics',
    subtitle: 'Know your best buyers, top products, and AI business forecasts.',
    icon: Users,
    badge: 'CRM & Insights',
    description:
      'Store customer contact details and notes with automatic order count and lifetime spend calculation. Pair it with 30-day Sales Analytics, Top Products ranking, and one-click AI Predictions for restock and cashflow recommendations.',
    highlights: [
      'Automatic order count & total spend calculated per customer',
      '30-day sales chart, Average Order Value, and Completion Rate KPIs',
      'Top-selling products leaderboard ranked by revenue',
      'AI Predictions card generates restock, top-seller & udhaari recovery insights',
    ],
    preview: {
      cards: [
        { label: 'AVG ORDER VALUE', value: '₹1,079', sub: 'Across active orders' },
        { label: 'COMPLETION RATE', value: '75%', sub: 'Fulfillment rate', orange: true },
        { label: 'TOP PRODUCT', value: 'Basmati Rice', sub: '10 units · ₹1,200', dark: true },
      ],
    },
  },
  {
    id: 'assistant',
    step: '07',
    title: 'Voice Assistant & + Quick Actions',
    subtitle: 'Hands-free Hindi, Marathi & English commands plus 1-tap creation.',
    icon: Mic,
    badge: 'AI & Speed Dial',
    description:
      'Use the floating AI button to speak or type commands like "today revenue", "low stock", "pending udhaari", or "open billing". Use the floating + Speed Dial right above it to add Udhaari, Customers, Orders, Bills, or Inventory from any screen.',
    highlights: [
      'Multilingual command interpreter (Hindi, Marathi, English)',
      'Microphone speech input via browser Web Speech API + text input',
      'Floating + Quick Actions jumps to any module and opens its creation modal',
      '100% browser-based localStorage persistence — works offline-ready on GitHub Pages',
    ],
    preview: {
      cards: [
        { label: 'VOICE COMMAND', value: '"Aaj ki bikri?"', sub: 'Returns today’s revenue', dark: true },
        { label: 'VOICE COMMAND', value: '"Pending udhaari"', sub: 'Lists unpaid credit', orange: true },
        { label: '+ SPEED DIAL', value: '5 Quick Flows', sub: 'Udhaari • Customer • Order • Bill • Stock' },
      ],
    },
  },
];

export default function PlatformTour({ onStartDemo, onGoLogin, onBackHome }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TOUR_STEPS[activeIdx];
  const Icon = current.icon;

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-950">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-bold text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </button>
            <div className="h-4 w-px bg-zinc-200" />
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
                <Brain className="h-4 w-4" />
              </div>
              <span className="text-base font-black tracking-tight">
                Dukan<span className="text-[#FF6B00]">.</span>Brain{' '}
                <span className="hidden text-xs font-semibold text-zinc-400 sm:inline">
                  / Interactive Tour
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onGoLogin}
              className="rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-xs font-bold text-zinc-800 transition hover:bg-zinc-50"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onStartDemo('dashboard')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-orange-600"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Launch Live Demo
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        {/* Hero Intro */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold text-[#FF6B00]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Platform Walkthrough · 7 Core Modules
            </div>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-zinc-950 sm:text-5xl">
              How DukaanBrain Works<span className="text-[#FF6B00]">.</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-base">
              Explore every module of the Dukan Brain operating system below, or
              click <strong>Launch Live Demo</strong> at any step to jump straight
              into the interactive app pre-loaded with realistic shop data.
            </p>
          </div>
        </div>

        {/* Tour Stepper Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Step Selector */}
          <div className="space-y-2 lg:col-span-4">
            {TOUR_STEPS.map((item, idx) => {
              const StepIcon = item.icon;
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-zinc-950 bg-zinc-950 text-white shadow-md'
                      : 'border-zinc-200 bg-white text-zinc-800 hover:border-orange-200'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      active
                        ? 'bg-[#FF6B00] text-white'
                        : 'bg-orange-50 text-[#FF6B00]'
                    }`}
                  >
                    <StepIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[10px] font-bold uppercase tracking-widest ${
                        active ? 'text-orange-300' : 'text-zinc-400'
                      }`}
                    >
                      Step {item.step} · {item.badge}
                    </div>
                    <div className="truncate text-sm font-black">{item.title}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detail & Live Preview Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3.5 py-1 text-xs font-bold text-[#FF6B00]">
                  <Icon className="h-3.5 w-3.5" />
                  Step {current.step} — {current.badge}
                </span>
                <span className="text-xs font-semibold text-zinc-400">
                  {activeIdx + 1} of {TOUR_STEPS.length}
                </span>
              </div>

              <h2 className="mt-5 text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">
                {current.title}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-zinc-500">
                {current.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                {current.description}
              </p>

              {/* Simulated Live Preview Strip */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {current.preview.cards.map((card) => (
                  <div
                    key={card.label}
                    className={`rounded-2xl p-4 ${
                      card.dark
                        ? 'bg-[#3D3D3D] text-white'
                        : card.orange
                        ? 'bg-[#FF7B33] text-white'
                        : 'border border-zinc-200 bg-zinc-50 text-zinc-950'
                    }`}
                  >
                    <div
                      className={`text-[10px] font-bold uppercase tracking-widest ${
                        card.dark || card.orange ? 'text-white/75' : 'text-zinc-400'
                      }`}
                    >
                      {card.label}
                    </div>
                    <div className="mt-2 text-xl font-black tracking-tight">
                      {card.value}
                    </div>
                    <div
                      className={`mt-1 text-xs ${
                        card.dark || card.orange ? 'text-white/85' : 'text-zinc-500'
                      }`}
                    >
                      {card.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Capabilities */}
              <div className="mt-6">
                <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">
                  Key Capabilities
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {current.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-zinc-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Navigation & Try Module CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeIdx === 0}
                  onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-bold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={activeIdx === TOUR_STEPS.length - 1}
                  onClick={() =>
                    setActiveIdx((i) => Math.min(TOUR_STEPS.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-bold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onStartDemo(
                    current.id === 'assistant'
                      ? 'dashboard'
                      : current.id === 'customers'
                      ? 'analytics'
                      : current.id
                  )
                }
                className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-orange-600"
              >
                <Plus className="h-3.5 w-3.5" />
                Try This in Live Demo
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architecture Summary */}
        <div className="mt-10 grid grid-cols-1 gap-4 rounded-3xl bg-zinc-950 p-7 text-white sm:grid-cols-3 sm:p-8">
          <div className="flex items-start gap-3">
            <BarChart3 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
            <div>
              <h3 className="text-sm font-black">100% Client-Side & Fast</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Runs directly in your browser with automatic localStorage persistence
                and zero backend fees.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mic className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
            <div>
              <h3 className="text-sm font-black">Multilingual Voice Ready</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Built-in AI command assistant handles English, Hindi, and Marathi
                shop queries.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Play className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
            <div>
              <h3 className="text-sm font-black">Instant Sample Workspace</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Launch the demo anytime to test real invoices, stock alerts,
                udhaari entries, and charts.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
