const levelStyle = {
  good: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  warn: 'border-amber-200 bg-amber-50 text-amber-900',
  info: 'border-slate-200 bg-slate-50 text-slate-800',
};

function formatTime(iso) {
  if (!iso) return null;
  try {
    return new Date(iso).toLocaleString('zh-CN', { hour12: false });
  } catch {
    return null;
  }
}

function sourceLabel(src) {
  if (src === 'llm') return 'LLM';
  if (src === 'local') return '本地规则';
  return null;
}

export default function SuggestionPanel({
  suggestions,
  analyzing,
  lastAnalyzedAt,
  lastSource,
  analysisNote,
}) {
  const tag = sourceLabel(lastSource);

  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm h-fit lg:sticky lg:top-6">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-semibold text-slate-900">优化建议</h3>
          {tag ? (
            <span className="text-[10px] font-medium rounded-full bg-brand-100 text-brand-800 px-2 py-0.5">
              {tag}
            </span>
          ) : null}
        </div>
        {lastAnalyzedAt ? (
          <span className="text-[10px] text-slate-400 whitespace-nowrap">
            {formatTime(lastAnalyzedAt)}
          </span>
        ) : null}
      </div>
      {analysisNote ? (
        <p className="mt-3 text-xs rounded-lg border border-amber-200 bg-amber-50 text-amber-900 px-2 py-2 leading-relaxed">
          {analysisNote}
        </p>
      ) : null}
      {analyzing ? (
        <p className="mt-4 text-sm text-slate-500">正在分析，请稍候…</p>
      ) : null}
      {!analyzing && suggestions.length === 0 && !analysisNote ? (
        <p className="mt-4 text-sm text-slate-500">
          点击「分析文书」：已配置 LLM 时将请求模型；否则使用本地规则清单。
        </p>
      ) : null}
      <ul className="mt-4 space-y-3">
        {suggestions.map((s) => (
          <li
            key={s.id}
            className={`rounded-lg border px-3 py-2.5 text-sm ${levelStyle[s.level] || levelStyle.info}`}
          >
            <p className="font-medium">{s.title}</p>
            <p className="mt-1 text-xs leading-relaxed opacity-95">{s.detail}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
