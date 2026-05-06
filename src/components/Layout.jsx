import { NavLink, Outlet } from 'react-router-dom';

const nav = [
  { to: '/', label: '概览', end: true },
  { to: '/school-match', label: '选校匹配' },
  { to: '/essay-optimize', label: '文书优化' },
  { to: '/timeline', label: '时间线规划' },
  { to: '/case-review', label: '案例复盘' },
];

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="w-full md:w-56 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-white">
        <div className="p-4 md:p-6 border-b border-slate-100">
          <h1 className="text-lg font-semibold text-slate-900">商科留学规划助手</h1>
          <p className="text-xs text-slate-500 mt-1">React · Tailwind</p>
        </div>
        <nav className="p-3 flex md:flex-col gap-1 overflow-x-auto">
          {nav.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  'whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                ].join(' ')
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-8 max-w-5xl w-full mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
