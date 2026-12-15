import {
  Brain,
  ArrowRight,
  Zap,
  LayoutDashboard,
  Package,
  FileText,
  ShoppingCart,
  Users,
  Mic,
  ShieldCheck,
  Globe,
} from 'lucide-react';

const STATS = [
  { value: '500+', label: 'Active Users' },
  { value: '2,000+', label: 'Invoices Generated' },
  { value: '3', label: 'Languages' },
  { value: '99.9%', label: 'Uptime' },
];

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: 'Smart Dashboard',
    description: 'Real-time sales, revenue & profit insights at a glance',
  },
  {
    icon: Package,
    title: 'Inventory Control',
    description: 'Track stock levels with low-stock alerts & auto-suggestions',
  },
  {
    icon: FileText,
    title: 'GST Billing',
    description: 'Generate invoices with auto tax calculation & PDF export',
  },
  {
    icon: ShoppingCart,
    title: 'Order Tracking',
    description: 'End-to-end order management with status updates',
  },
  {
    icon: Users,
    title: 'Customer CRM',
    description: 'Store details, track purchase history & smart suggestions',
  },
  {
    icon: Mic,
    title: 'Voice Assistant',
    description: 'Hindi, Marathi & English voice commands to run your shop',
  },
];

export default function LandingPage({ isAuthenticated, onOpenApp, onOpenTour }) {
  return (
    <div className="min-h-screen bg-white text-zinc-950">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-zinc-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-white shadow-sm">
              <Brain className="h-5 w-5" />
            </div>
            <span className="text-xl font-black tracking-tight text-zinc-950">
              Dukan<span className="text-[#FF6B00]">.</span>Brain
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenTour}
              className="rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-bold text-zinc-800 transition hover:bg-zinc-50"
            >
              Platform Tour
            </button>
            <button
              type="button"
              onClick={onOpenApp}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
            >
              {isAuthenticated ? 'Open App' : 'Open App'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-5 pt-16 pb-14 text-center sm:px-8 sm:pt-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-bold text-[#FF6B00]">
          <Zap className="h-3.5 w-3.5 fill-current" />
          Smart Digital Brain for Your Dukan
        </div>

        <h1 className="mt-7 text-4xl font-black tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl">
          Run Your{' '}
          <span className="text-[#FF6B00]">Business</span> Smarter
          <span className="text-[#FF6B00]">.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-500 sm:text-lg">
          Dukan Brain digitizes your inventory, billing, orders &amp; analytics —
          with an AI voice assistant that speaks Hindi, Marathi &amp; English.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onOpenApp}
            className="inline-flex items-center gap-2.5 rounded-2xl bg-[#FF6B00] px-7 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
          >
            Get Started Free
            <ArrowRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onOpenTour}
            className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-6 py-4 text-base font-bold text-zinc-900 transition hover:bg-zinc-50"
          >
            Interactive Demo &amp; Tour
          </button>
        </div>

        {/* 4 Stat Badges */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-zinc-100 bg-zinc-50/70 px-4 py-5"
            >
              <div className="text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-zinc-500">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-tight text-zinc-950 sm:text-4xl">
            Everything Your Dukan Needs<span className="text-[#FF6B00]">.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-500 sm:text-base">
            One platform to manage your entire business — from inventory to
            invoicing, all powered by AI.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-3xl border border-zinc-200 bg-white p-7 transition hover:border-orange-200 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-black tracking-tight text-zinc-950">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Dark CTA Card */}
      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
        <div className="rounded-[32px] bg-black px-6 py-14 text-center text-white shadow-xl sm:px-12 sm:py-16">
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
            Ready to Digitize
            <br />
            Your Dukan<span className="text-[#FF6B00]">?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
            Join thousands of small businesses already running smarter with
            Dukan Brain.
          </p>
          <button
            type="button"
            onClick={onOpenApp}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-[#FF6B00] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Start Now — It&apos;s Free
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-7 text-xs text-zinc-500 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2 font-black text-zinc-950">
            <Brain className="h-4 w-4 text-[#FF6B00]" />
            <span>Dukan Brain</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-zinc-400" />
              Secure
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-zinc-400" />
              Multilingual
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-zinc-400" />
              AI-Powered
            </span>
          </div>

          <p>© 2026 Dukan Brain. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
