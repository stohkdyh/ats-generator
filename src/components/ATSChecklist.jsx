import { evaluateATSReadiness } from '../utils/atsChecks';

export default function ATSChecklist({ cv }) {
  const { checks, score } = evaluateATSReadiness(cv);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-base font-semibold text-slate-900">ATS Readiness Checker</h2>
      <p className="mt-1 text-sm text-slate-600">
        Skor otomatis berdasarkan kelengkapan data penting untuk CV ramah ATS.
      </p>

      <div className="mt-4 rounded-lg bg-slate-100 p-3">
        <p className="text-sm text-slate-600">Skor</p>
        <p className="text-2xl font-bold text-slate-900">{score}%</p>
      </div>

      <ul className="mt-4 space-y-2 text-sm">
        {checks.map((item) => (
          <li
            key={item.label}
            className={`rounded-md border px-3 py-2 ${
              item.pass
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-amber-200 bg-amber-50 text-amber-700'
            }`}
          >
            {item.pass ? 'Lolos' : 'Perlu perhatian'} - {item.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
