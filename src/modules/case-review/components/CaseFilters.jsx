export default function CaseFilters({
  degree,
  region,
  outcome,
  keyword,
  onDegree,
  onRegion,
  onOutcome,
  onKeyword,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <select
        value={degree}
        onChange={(e) => onDegree(e.target.value)}
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm min-w-[140px]"
      >
        <option value="all">学位：全部</option>
        <option value="msc">硕士</option>
        <option value="mba">MBA</option>
      </select>
      <select
        value={region}
        onChange={(e) => onRegion(e.target.value)}
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm min-w-[140px]"
      >
        <option value="all">地区：全部</option>
        <option value="us">美国</option>
        <option value="uk">英国</option>
        <option value="eu">欧陆</option>
        <option value="apac">亚太</option>
      </select>
      <select
        value={outcome}
        onChange={(e) => onOutcome(e.target.value)}
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm min-w-[140px]"
      >
        <option value="all">结果：全部</option>
        <option value="admitted">录取</option>
        <option value="waitlist">候补</option>
        <option value="rejected">拒信</option>
      </select>
      <input
        type="search"
        value={keyword}
        onChange={(e) => onKeyword(e.target.value)}
        placeholder="关键词：学校 / 项目 / 亮点"
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm min-w-[200px] flex-1"
      />
    </div>
  );
}
