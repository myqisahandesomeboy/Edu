function parseTime(iso) {
  const [y, mo, d] = iso.split('-').map((x) => Number(x));
  if (!y || !mo || !d) return NaN;
  return new Date(y, mo - 1, d).getTime();
}

function formatTs(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}年${d.getMonth() + 1}月`;
}

const catColor = {
  考试: 'bg-violet-500',
  文书: 'bg-brand-600',
  材料: 'bg-amber-500',
  申请: 'bg-emerald-600',
  面试: 'bg-rose-500',
  其他: 'bg-slate-500',
};

export default function GanttPreview({ items }) {
  if (!items.length) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="font-semibold text-slate-900">时间轴预览</h3>
        <p className="mt-3 text-sm text-slate-500">添加里程碑后将在此按比例排布。</p>
      </section>
    );
  }

  const times = items.map((m) => parseTime(m.date)).filter((t) => !Number.isNaN(t));
  let min = Math.min(...times);
  let max = Math.max(...times);
  if (max === min) {
    min -= 15 * 86400000;
    max += 15 * 86400000;
  } else {
    const pad = (max - min) * 0.08;
    min -= pad;
    max += pad;
  }
  const span = max - min || 1;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">时间轴预览</h3>
      <p className="text-xs text-slate-500 mt-1">
        {formatTs(min)} — {formatTs(max)}
      </p>

      <div className="mt-4 relative h-36 rounded-lg bg-slate-50 border border-slate-100 overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-px bg-slate-200 top-1/2" />
        {items.map((m) => {
          const t = parseTime(m.date);
          if (Number.isNaN(t)) return null;
          const pct = ((t - min) / span) * 100;
          const color = catColor[m.category] || catColor.其他;
          return (
            <div
              key={m.id}
              className="absolute top-0 bottom-0 flex flex-col items-center group"
              style={{ left: `${pct}%`, transform: 'translateX(-50%)' }}
            >
              <div
                className={`mt-4 h-3 w-3 rounded-full ${color} ring-2 ring-white shadow cursor-default`}
                title={`${m.date} ${m.label}`}
              />
              <div className="mt-1 max-w-[100px] text-center text-[10px] text-slate-600 leading-tight line-clamp-2 px-0.5">
                {m.label}
              </div>
              <div className="text-[9px] text-slate-400 font-mono">{m.date.slice(5)}</div>
            </div>
          );
        })}
      </div>

      <ul className="mt-4 space-y-1.5 max-h-40 overflow-y-auto text-xs text-slate-600">
        {items.map((m) => (
          <li key={m.id} className="flex gap-2">
            <span className={`mt-1 h-2 w-2 rounded-full shrink-0 ${catColor[m.category] || catColor.其他}`} />
            <span>
              <span className="font-mono text-slate-500">{m.date}</span> · {m.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
