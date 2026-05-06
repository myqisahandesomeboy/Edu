import { REGION_LABELS, OUTCOME_LABELS } from '../data/cases';

const outcomeStyle = {
  admitted: 'bg-emerald-100 text-emerald-800',
  waitlist: 'bg-amber-100 text-amber-900',
  rejected: 'bg-slate-200 text-slate-700',
};

export default function CaseCard({ data }) {
  const { school, program, cycle, highlights, takeaway, region, degree, outcome } = data;
  const title = `${program} @ ${school}`;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm h-full flex flex-col">
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-900 leading-snug">{title}</h3>
          <p className="text-xs text-slate-500 mt-1">{cycle}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 justify-end">
          <span className="text-[10px] rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
            {degree === 'mba' ? 'MBA' : '硕士'}
          </span>
          <span className="text-[10px] rounded-full bg-brand-50 px-2 py-0.5 text-brand-800">
            {REGION_LABELS[region] || region}
          </span>
          <span
            className={`text-[10px] rounded-full px-2 py-0.5 font-medium ${outcomeStyle[outcome] || 'bg-slate-100 text-slate-700'}`}
          >
            {OUTCOME_LABELS[outcome] || outcome}
          </span>
        </div>
      </header>
      <ul className="mt-3 flex flex-wrap gap-2">
        {highlights.map((h) => (
          <li key={h} className="text-xs rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">
            {h}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-slate-600 flex-1 border-t border-slate-100 pt-4">
        <span className="font-medium text-slate-800">复盘要点：</span>
        {takeaway}
      </p>
    </article>
  );
}
