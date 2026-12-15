import { useState } from 'react';
import { ArrowLeft, Brain } from 'lucide-react';

export default function LoginPage({ onSignIn, onBackHome }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');

  const completeSignIn = (userEmail) => {
    onSignIn({
      email: userEmail || 'owner@dukanbrain.app',
      signedInAt: new Date().toISOString(),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setNotice('Please enter an email and password, or use Continue with Google.');
      return;
    }
    completeSignIn(email.trim());
  };

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-4 py-10"
      style={{
        backgroundColor: '#f7f7f5',
        backgroundImage:
          'radial-gradient(rgba(0,0,0,0.035) 1px, transparent 1px)',
        backgroundSize: '16px 16px',
      }}
    >
      <div className="w-full max-w-[424px] rounded-3xl border border-zinc-200 bg-white p-8 shadow-lg">
        {/* Header & Branding */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#FF6B00]">
            <Brain className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-2xl font-black tracking-tight text-zinc-950">
            {mode === 'signin'
              ? 'Welcome to Dukan Brain'
              : 'Create your account'}
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {mode === 'signin'
              ? 'Sign in to continue'
              : 'Get started with Dukan Brain'}
          </p>
        </div>

        {/* Google OAuth Button */}
        <button
          type="button"
          onClick={() => completeSignIn('google-owner@dukanbrain.app')}
          className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl border border-zinc-200 bg-white py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3 text-xs text-zinc-400">
          <div className="h-px flex-1 bg-zinc-200" />
          <span>or</span>
          <div className="h-px flex-1 bg-zinc-200" />
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-zinc-800">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setNotice('');
              }}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-800">
                Password
              </label>
              {mode === 'signin' && (
                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      'Local demo login enabled — enter any email & password or click Continue with Google.'
                    )
                  }
                  className="text-xs text-zinc-500 hover:text-zinc-900"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setNotice('');
              }}
              placeholder="••••••••"
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900"
            />
          </div>

          {notice && (
            <p className="rounded-xl bg-orange-50 px-3 py-2 text-xs text-orange-800">
              {notice}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-zinc-950 py-3 text-sm font-bold text-white transition hover:bg-zinc-800"
          >
            {mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        {/* Sign-up Toggle */}
        <p className="mt-5 text-center text-xs text-zinc-500">
          {mode === 'signin' ? 'New here? ' : 'Already have an account? '}
          <button
            type="button"
            onClick={() => {
              setMode((m) => (m === 'signin' ? 'signup' : 'signin'));
              setNotice('');
            }}
            className="font-semibold text-blue-600 underline hover:text-blue-700"
          >
            {mode === 'signin' ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </div>

      <button
        type="button"
        onClick={onBackHome}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </button>
    </div>
  );
}
