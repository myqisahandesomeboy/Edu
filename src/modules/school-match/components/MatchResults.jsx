function TierBlock({ label, items }) {
  if (!items.length) {
    return (
      <li>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
        <p className="mt-2 text-sm text-slate-400">暂无项目（可调低筛选条件或更换地区）</p>
      </li>
    );
  }
  return (
    <li>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <ul className="mt-2 space-y-3">
        {items.map((p) => (
          <li
            key={p.id}
            className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2 text-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-medium text-slate-900">
                {p.school} · {p.program}
              </span>
              <span className="text-xs font-mono text-slate-500">
                契合差 {p.gap > 0 ? `+${p.gap}` : p.gap}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">{p.note}</p>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function MatchResults({ profile, result, loading, error, competitiveness }) {
  const stale =
    result &&
    result.profileSnapshot != null &&
    JSON.stringify(profile) !== result.profileSnapshot;
  if (loading && !result) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm min-h-[240px] flex items-center justify-center">
        <p className="text-sm text-slate-500">正在根据画像计算梯度…</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-xl border border-red-200 bg-red-50 p-5 shadow-sm">
        <p className="text-sm text-red-800">{error}</p>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="rounded-xl border border-dashed border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="font-semibold text-slate-900">匹配结果</h3>
        <p className="mt-3 text-sm text-slate-500">
          填写左侧画像并点击「生成匹配清单」，将在此展示冲刺 / 匹配 / 保底项目及备注。
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm relative">
      {loading ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-white/70">
          <span className="text-sm text-slate-600">更新中…</span>
        </div>
      ) : null}
      {stale ? (
        <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          申请画像已变更，当前清单可能与左侧不一致，请再次点击「生成匹配清单」。
        </div>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h3 className="font-semibold text-slate-900">匹配结果</h3>
        <p className="text-xs text-slate-500">
          综合竞争力估算：<span className="font-mono font-semibold text-brand-700">{competitiveness}</span> / 100
        </p>
      </div>
      <p className="text-xs text-slate-500 mt-1">
        契合差 = 你的竞争力 − 项目选拔强度；越高表示相对更有把握（演示规则，非官方录取预测）。
      </p>
      <ul className="mt-4 space-y-6">
        {result.tiers.map((t) => (
          <TierBlock key={t.key} label={t.label} items={t.items} />
        ))}
      </ul>
    </section>
  );
}
