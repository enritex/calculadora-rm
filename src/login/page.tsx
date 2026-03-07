import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

type AuthMode = 'login' | 'register';

export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  // Redirigir si ya hay sesión
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) navigate('/', { replace: true });
      } finally {
        setCheckingSession(false);
      }
    };
    checkSession();
  }, [navigate]);

  const handleSignUp = async () => {
    setError(null);
    setSuccessMessage(null);
    if (!email.trim() || !password) {
      setError('Email y contraseña son obligatorios.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    setLoading(true);
    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { emailRedirectTo: `${window.location.origin}/` },
      });
      if (authError) throw authError;
      if (data.user && !data.session) {
        setSuccessMessage('Cuenta creada. Revisa tu email para confirmar antes de iniciar sesión.');
        setPassword('');
        return;
      }
      if (data.session) {
        navigate('/', { replace: true });
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al registrar.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    setError(null);
    setSuccessMessage(null);
    if (!email.trim() || !password) {
      setError('Email y contraseña son obligatorios.');
      return;
    }
    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (authError) throw authError;
      navigate('/', { replace: true });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') handleSignIn();
    else handleSignUp();
  };

  const toggleMode = () => {
    setMode((m) => (m === 'login' ? 'register' : 'login'));
    setError(null);
    setSuccessMessage(null);
  };

  if (checkingSession) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100">
        <div className="text-zinc-400">Cargando...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex bg-zinc-950 text-zinc-100">
      {/* Background - grid pattern + gradient */}
      <div
        className="fixed inset-0 -z-10 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"
        aria-hidden
      />
      <div
        className="fixed inset-0 -z-10 bg-gradient-to-b from-lime-500/5 via-transparent to-transparent"
        aria-hidden
      />

      {/* Left Panel - Stats & Info */}
      <div className="hidden lg:flex lg:w-[420px] xl:w-[480px] flex-col justify-center gap-8 px-12 xl:px-16">
        <div>
          <h1 className="text-3xl xl:text-4xl font-bold tracking-tight">
            Calculadora <span className="text-lime-400">1RM</span>
          </h1>
          <p className="mt-3 text-zinc-400 text-lg">
            Registra tus levantamientos y estima tu repetición máxima.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 backdrop-blur-sm">
            <div className="text-lime-400 font-semibold text-sm uppercase tracking-wider">
              Ejercicios
            </div>
            <div className="mt-1 text-2xl font-bold text-zinc-100">Press Banca · Sentadilla · Peso Muerto</div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 backdrop-blur-sm">
            <div className="text-lime-400 font-semibold text-sm uppercase tracking-wider">
              Historial
            </div>
            <div className="mt-1 text-2xl font-bold text-zinc-100">Guarda tu progreso en la nube</div>
          </div>
        </div>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8 shadow-xl backdrop-blur-sm">
            <h2 className="text-xl font-semibold text-zinc-100">
              {mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              {mode === 'login'
                ? 'Introduce tu email y contraseña para continuar'
                : 'Regístrate con tu email y una contraseña (mín. 6 caracteres)'}
            </p>

            {error && (
              <div
                className="mt-4 rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                role="alert"
              >
                {error}
              </div>
            )}
            {successMessage && (
              <div
                className="mt-4 rounded-lg border border-lime-500/50 bg-lime-500/10 px-4 py-3 text-sm text-lime-400"
                role="status"
              >
                {successMessage}
              </div>
            )}

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-300">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20"
                  autoComplete="email"
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-zinc-300">
                  Contraseña
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-lime-500 focus:ring-2 focus:ring-lime-500/20"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-lime-500 px-4 py-3 font-semibold text-zinc-950 transition hover:bg-lime-400 focus:outline-none focus:ring-2 focus:ring-lime-500 focus:ring-offset-2 focus:ring-offset-zinc-900 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Espera...' : mode === 'login' ? 'Entrar' : 'Registrarme'}
              </button>

              <p className="text-center text-sm text-zinc-400">
                {mode === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="font-medium text-lime-400 hover:text-lime-300 transition underline underline-offset-2"
                >
                  {mode === 'login' ? 'Regístrate' : 'Inicia sesión'}
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
