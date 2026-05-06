import { TRACK_OPTIONS } from '../data/programs';

export default function ProfileForm({ profile, onChange, onSubmit, onReset, loading }) {
  const field =
    (name) =>
    (e) => {
      const v = e.target.type === 'number' ? e.target.value : e.target.value;
      onChange({ [name]: v });
    };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">申请画像</h3>
      <form
        className="mt-4 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm sm:col-span-2">
            <span className="text-slate-600">目标学位</span>
            <select
              value={profile.degreeType}
              onChange={field('degreeType')}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="msc">硕士（商科 / 泛商科）</option>
              <option value="mba">MBA</option>
              <option value="all">不限学位（对比全部项目）</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">方向偏好</span>
            <select
              value={profile.track}
              onChange={field('track')}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              {TRACK_OPTIONS.map((o) => (
                <option key={o.value || 'any'} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">地区偏好</span>
            <select
              value={profile.region}
              onChange={field('region')}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="all">不限</option>
              <option value="us">美国</option>
              <option value="uk">英国</option>
              <option value="eu">欧陆</option>
              <option value="apac">亚太</option>
            </select>
          </label>
        </div>

        <label className="block text-sm">
          <span className="text-slate-600">本科 GPA（4.0 制）</span>
          <input
            type="number"
            step="0.01"
            min="0"
            max="4"
            value={profile.gpa}
            onChange={field('gpa')}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="text-slate-600">标化类型</span>
            <select
              value={profile.testType}
              onChange={(e) => {
                const v = e.target.value;
                if (v === 'none') onChange({ testType: v, testScore: '' });
                else onChange({ testType: v });
              }}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="none">暂无 / 未考试</option>
              <option value="gmat">GMAT</option>
              <option value="gre">GRE（V+Q 总分）</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">
              {profile.testType === 'gre' ? 'GRE 总分 (V+Q)' : profile.testType === 'gmat' ? 'GMAT 分数' : '分数（若适用）'}
            </span>
            <input
              type="number"
              disabled={profile.testType === 'none'}
              placeholder={profile.testType === 'gre' ? '如 325' : '如 700'}
              value={profile.testType === 'none' ? '' : profile.testScore}
              onChange={field('testScore')}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 disabled:bg-slate-50 disabled:text-slate-400"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="text-slate-600">全职工作（月）</span>
            <input
              type="number"
              min="0"
              value={profile.workMonths}
              onChange={field('workMonths')}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">实习段数（可累计）</span>
            <input
              type="number"
              min="0"
              value={profile.internships}
              onChange={field('internships')}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-brand-600 px-5 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {loading ? '计算中…' : '生成匹配清单'}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            重置默认
          </button>
        </div>
      </form>
    </section>
  );
}
