import React, { useMemo, useState } from 'react';

const INTENSIDADES = [95, 90, 85, 80, 75, 60, 50, 30];

const CalculadoraRM: React.FC = () => {
  const [peso, setPeso] = useState<number | ''>('');
  const [reps, setReps] = useState<number | ''>('');

  const rm = useMemo(() => {
    const pesoNum = typeof peso === 'string' ? Number(peso) || 0 : peso;
    const repsNum = typeof reps === 'string' ? Number(reps) || 0 : reps;

    if (!pesoNum || !repsNum || repsNum >= 37) return 0;

    const denominador = 1.0278 - 0.0278 * repsNum;
    if (denominador <= 0) return 0;

    return pesoNum / denominador;
  }, [peso, reps]);

  const tabla = useMemo(
    () =>
      INTENSIDADES.map((intensidad) => ({
        intensidad,
        peso: rm ? (rm * intensidad) / 100 : 0,
      })),
    [rm]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-slate-900 text-slate-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-4xl bg-slate-950/90 backdrop-blur-xl border border-emerald-500/30 rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.9)] p-6 md:p-10 space-y-8">
        {/* Cabecera */}
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/60 text-emerald-300 text-xs font-semibold tracking-wide uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.9)] animate-pulse" />
              CAFYD · Training Lab
            </p>
            <h1 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight">
              Calculadora de 1RM
            </h1>
            <p className="mt-2 text-sm md:text-base text-slate-300 max-w-xl">
              Estima tu 1RM con la fórmula de{' '}
              <span className="font-semibold text-emerald-300">Brzycki</span> y obtén las cargas
              objetivo clave para programar tus sesiones de fuerza de forma precisa.
            </p>
          </div>
          <div className="flex md:flex-col items-center gap-2 text-xs text-emerald-300">
            <span className="px-3 py-1 rounded-full border border-emerald-500/40 bg-emerald-500/10">
              Evidencia · Control · Rendimiento
            </span>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] gap-6 md:gap-8 items-start">
          {/* Columna izquierda: inputs */}
          <section className="space-y-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-100">
                Peso levantado
                <span className="ml-1 text-xs font-normal text-slate-400">(kg)</span>
              </label>
              <input
                type="number"
                min={0}
                value={peso}
                onChange={(e) => {
                  const value = e.target.value;
                  setPeso(value === '' ? '' : Number(value));
                }}
                className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:border-emerald-400/80 transition-colors placeholder:text-slate-500"
                placeholder="Ej. 80"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-100">Repeticiones</label>
              <input
                type="number"
                min={1}
                max={36}
                value={reps}
                onChange={(e) => {
                  const value = e.target.value;
                  setReps(value === '' ? '' : Number(value));
                }}
                className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/80 focus:border-emerald-400/80 transition-colors placeholder:text-slate-500"
                placeholder="Ej. 5"
              />
              <p className="text-xs text-slate-500">
                Rango recomendado: entre 1 y 12 repeticiones para una estimación más fiable.
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-500/20 via-emerald-500/5 to-transparent px-4 py-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-emerald-300 uppercase">
                  1RM estimado (Brzycki)
                </p>
                <p className="mt-1 text-2xl font-extrabold text-emerald-200 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]">
                  {rm ? rm.toFixed(2) : '--'} <span className="text-base font-semibold">kg</span>
                </p>
              </div>
              <div className="text-right text-[11px] text-slate-300 max-w-[180px]">
                1RM = peso / (1.0278 − 0.0278 × reps)
              </div>
            </div>

            {typeof reps === 'number' && reps > 12 && reps < 37 && (
              <p className="text-xs text-amber-200 bg-amber-500/10 border border-amber-400/40 rounded-xl px-3 py-2">
                Por encima de 12 repeticiones, la estimación puede perder precisión. Úsalo como
                referencia orientativa.
              </p>
            )}

            {typeof reps === 'number' && reps >= 37 && (
              <p className="text-xs text-red-200 bg-red-500/15 border border-red-500/50 rounded-xl px-3 py-2">
                La fórmula de Brzycki no es válida a partir de 37 repeticiones. Reduce las reps para
                obtener una estimación útil.
              </p>
            )}
          </section>

          {/* Columna derecha: tabla */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-[0_0_40px_rgba(16,185,129,0.15)]">
            <div className="px-4 py-3 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wide text-emerald-300 uppercase">
                  Tabla de intensidades
                </p>
                <p className="text-[11px] text-slate-300">
                  Cargas relativas en función del 1RM estimado.
                </p>
              </div>
              <span className="text-[10px] px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/60">
                Fuerza · Potencia · Hipertrofia
              </span>
            </div>

            <div className="max-h-80 overflow-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-slate-950 text-xs uppercase tracking-wide text-emerald-300 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Intensidad</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Peso objetivo (kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {tabla.map((fila) => (
                    <tr
                      key={fila.intensidad}
                      className="border-t border-slate-800 odd:bg-slate-900/80 even:bg-slate-900/60 hover:bg-emerald-500/10 transition-colors"
                    >
                      <td className="px-4 py-2.5 text-slate-100">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
                          <span className="font-medium">{fila.intensidad}%</span>
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-right text-emerald-200 font-semibold">
                        {rm ? fila.peso.toFixed(2) : '--'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>

        {/* Pie */}
        <footer className="pt-2 text-[11px] text-slate-500 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <p>
            Herramienta orientada a la práctica profesional y académica en CAFYD. Ajusta siempre según
            la respuesta individual del deportista.
          </p>
          <p className="text-slate-600">
            Basado en la fórmula de Brzycki para la estimación de 1RM.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default CalculadoraRM;