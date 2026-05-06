import { useState } from 'react';

const CATEGORIES = ['考试', '文书', '材料', '申请', '面试', '其他'];

export default function MilestoneList({ items, onAdd, onUpdate, onRemove, onReset }) {
  const [date, setDate] = useState('');
  const [label, setLabel] = useState('');
  const [category, setCategory] = useState('申请');
  const [editingId, setEditingId] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    onAdd({ date, label, category });
    setLabel('');
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-slate-900">里程碑</h3>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('恢复为示例时间线？将覆盖当前列表。')) onReset();
          }}
          className="text-xs text-slate-500 hover:text-brand-600"
        >
          恢复示例
        </button>
      </div>

      <form onSubmit={handleAdd} className="mt-4 grid gap-3 sm:grid-cols-2 border border-slate-100 rounded-lg p-3 bg-slate-50/80">
        <label className="block text-sm sm:col-span-1">
          <span className="text-slate-600">日期</span>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
          />
        </label>
        <label className="block text-sm sm:col-span-1">
          <span className="text-slate-600">类型</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="text-slate-600">事项</span>
          <input
            required
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="如：主文书终稿"
            className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5 text-sm"
          />
        </label>
        <button
          type="submit"
          className="sm:col-span-2 rounded-lg bg-brand-600 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          添加节点
        </button>
      </form>

      <ol className="mt-5 space-y-2">
        {items.length === 0 ? (
          <li className="text-sm text-slate-500">暂无节点，请在上方添加。</li>
        ) : null}
        {items.map((m) => (
          <li
            key={m.id}
            className="rounded-lg border border-slate-100 bg-white px-3 py-2 text-sm flex flex-col gap-2"
          >
            {editingId === m.id ? (
              <EditRow
                milestone={m}
                categories={CATEGORIES}
                onSave={(patch) => {
                  onUpdate(m.id, patch);
                  setEditingId(null);
                }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div className="flex flex-wrap items-center gap-2 justify-between">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span className="font-mono text-xs text-slate-500 shrink-0">{m.date}</span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                    {m.category}
                  </span>
                  <span className="text-slate-800 truncate">{m.label}</span>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingId(m.id)}
                    className="text-xs text-brand-600 hover:underline"
                  >
                    编辑
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(m.id)}
                    className="text-xs text-red-600 hover:underline"
                  >
                    删除
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

function EditRow({ milestone, categories, onSave, onCancel }) {
  const [date, setDate] = useState(milestone.date);
  const [label, setLabel] = useState(milestone.label);
  const [category, setCategory] = useState(milestone.category);

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="rounded border border-slate-200 px-2 py-1 text-xs"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="rounded border border-slate-200 px-2 py-1 text-xs"
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <input
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        className="sm:col-span-2 rounded border border-slate-200 px-2 py-1 text-xs"
      />
      <div className="sm:col-span-2 flex gap-2 justify-end">
        <button type="button" onClick={onCancel} className="text-xs text-slate-600 hover:underline">
          取消
        </button>
        <button
          type="button"
          onClick={() => onSave({ date, label, category })}
          className="rounded bg-slate-900 px-2 py-1 text-xs text-white"
        >
          保存
        </button>
      </div>
    </div>
  );
}
