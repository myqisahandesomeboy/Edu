import CaseFilters from './components/CaseFilters';
import CaseCard from './components/CaseCard';
import { useCaseReview } from './hooks/useCaseList';

export default function CaseReviewPage() {
  const {
    degree,
    setDegree,
    region,
    setRegion,
    outcome,
    setOutcome,
    keyword,
    setKeyword,
    filtered,
    total,
  } = useCaseReview();

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">案例复盘</h2>
      <p className="text-slate-600 mt-2 mb-6">
        内置 {total} 条演示案例，支持按学位、地区、结果与关键词筛选；可替换为后端接口数据。
      </p>
      <CaseFilters
        degree={degree}
        region={region}
        outcome={outcome}
        keyword={keyword}
        onDegree={setDegree}
        onRegion={setRegion}
        onOutcome={setOutcome}
        onKeyword={setKeyword}
      />
      <p className="mt-3 text-xs text-slate-500">
        当前显示 {filtered.length} / {total} 条
      </p>
      {filtered.length === 0 ? (
        <p className="mt-8 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-xl py-12">
          没有符合筛选条件的案例，请放宽条件。
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {filtered.map((c) => (
            <li key={c.id}>
              <CaseCard data={c} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
