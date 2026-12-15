import { Brain } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      <div className="relative flex items-center justify-center">
        <div className="h-20 w-20 animate-spin rounded-full border-4 border-orange-100 border-t-[#FF6B00]" />
        <div className="absolute flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B00] text-white shadow-md">
          <Brain className="h-6 w-6" />
        </div>
      </div>

      <h1 className="mt-6 text-xl font-black tracking-tight text-zinc-950">
        Dukan<span className="text-[#FF6B00]">.</span>Brain
      </h1>
      <p className="mt-1.5 text-xs font-medium uppercase tracking-widest text-zinc-400">
        Smart Digital Brain for Your Dukan
      </p>
    </div>
  );
}
