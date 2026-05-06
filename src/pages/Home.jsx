import { Link } from 'react-router-dom';
import { loadJSON } from '../lib/storage';

const cards = [
  {
    to: '/school-match',
    title: '选校匹配',
    desc: '按背景、目标与偏好生成院校清单与梯度建议。',
  },
  {
    to: '/essay-optimize',
    title: '文书优化',
    desc: '故事线梳理、段落结构与用词润色的一站式工作台。',
  },
  {
    to: '/timeline',
    title: '时间线规划',
    desc: '从考试、实习到网申截止的关键节点甘特视图。',
  },
  {
    to: '/case-review',
    title: '案例复盘',
    desc: '往届申请案例拆解，对比自身画像快速找差距。',
  },
];

function localStats() {
  const essay = loadJSON('bsap-essay-draft', '') || '';
  const timeline = loadJSON('bsap-timeline', null);
  const school = loadJSON('bsap-school-result', null);
  const milestoneCount = Array.isArray(timeline) ? timeline.length : 0;
  return {
    essayChars: essay.length,
    milestoneCount,
    competitiveness: school?.competitiveness ?? null,
    matchTotal:
      school?.tiers?.reduce((n, t) => n + (t.items?.length || 0), 0) ?? null,
  };
}

export default function Home() {
  const stats = localStats();

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">欢迎使用</h2>
      <p className="text-slate-600 mt-2">
        以下为基于本机浏览器缓存的进度快照（无账号同步）。进入各模块即可编辑与保存。
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <p className="text-xs text-slate-500">选校竞争力（上次生成）</p>
          <p className="mt-1 text-xl font-semibold text-slate-900">
            {stats.competitiveness != null ? `${stats.competitiveness} / 100` : '—'}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            匹配项目数 {stats.matchTotal != null ? stats.matchTotal : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <p className="text-xs text-slate-500">文书草稿长度</p>
          <p className="mt-1 text-xl font-semibold text-slate-900">{stats.essayChars} 字符</p>
          <p className="text-[11px] text-slate-500 mt-1">在「文书优化」中自动保存</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <p className="text-xs text-slate-500">时间线节点</p>
          <p className="mt-1 text-xl font-semibold text-slate-900">{stats.milestoneCount} 个</p>
          <p className="text-[11px] text-slate-500 mt-1">含示例或自定义里程碑</p>
        </div>
      </div>

      <h3 className="mt-10 text-sm font-semibold text-slate-700 uppercase tracking-wide">模块</h3>
      <ul className="mt-3 grid gap-4 sm:grid-cols-2">
        {cards.map(({ to, title, desc }) => (
          <li key={to}>
            <Link
              to={to}
              className="block h-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-500/40 hover:shadow-md transition-all"
            >
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="text-sm text-slate-600 mt-2">{desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
