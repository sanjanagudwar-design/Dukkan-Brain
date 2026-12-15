import { Brain } from 'lucide-react';

export default function LoginPreview({ onSignIn }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f6f4] p-4">
      <div className="w-full max-w-[424px] rounded-3xl border border-zinc-200 bg-white p-8 shadow-lg">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF6B00] text-white shadow-sm">
            <Brain className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-2xl font-black tracking-tight text-zinc-950">
            Welcome to Dukan Brain
          </h1>
          <p className="mt-1 text-sm text-zinc-500">Sign in to continue</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSignIn();
          }}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-700">
              Store Operator
            </label>
            <input
              type="text"
              defaultValue="Owner"
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-zinc-950 py-3 text-sm font-bold text-white transition hover:bg-zinc-800"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
