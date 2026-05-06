export default function EssayEditor({ value, onChange, onAnalyze, onClear, analyzing }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm min-h-[320px] flex flex-col">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h3 className="font-semibold text-slate-900">文书正文</h3>
        <span className="text-xs text-slate-500">PS / Essay / 小文书 · 本地草稿</span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-3 flex-1 w-full resize-y rounded-lg border border-slate-200 p-3 text-sm leading-relaxed focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 min-h-[280px]"
        placeholder="在此粘贴或撰写初稿…"
        spellCheck
      />
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onAnalyze}
          disabled={analyzing}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
        >
          {analyzing ? '分析中…' : '分析文书'}
        </button>
        <button
          type="button"
          onClick={onClear}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
        >
          清空草稿
        </button>
      </div>
    </section>
  );
}
