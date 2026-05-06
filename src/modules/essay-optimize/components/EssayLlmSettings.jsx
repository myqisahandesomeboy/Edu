export default function EssayLlmSettings({ llmMode, onLlmModeChange, llmConfigured }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm">
        <span className="font-medium text-slate-800">分析模式</span>
        <p className="text-xs text-slate-500 mt-0.5">
          {llmConfigured ? (
            <span className="text-emerald-700">已检测到 VITE_LLM_API_KEY（密钥将打进前端包，仅限本地调试）</span>
          ) : (
            <span>
              未配置密钥时使用本地规则。将 <code className="text-slate-700">.env.example</code> 复制为{' '}
              <code className="text-slate-700">.env.local</code> 后填写。上线请改走后端代理以免暴露
              Key。
            </span>
          )}
        </p>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <span className="text-slate-600 shrink-0">模式</span>
        <select
          value={llmMode}
          onChange={(e) => onLlmModeChange(e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm min-w-[200px]"
        >
          <option value="auto">智能（有 Key 则调 LLM，失败或未配置则用本地）</option>
          <option value="llm">仅 LLM（必须配置密钥）</option>
          <option value="local">仅本地规则（离线）</option>
        </select>
      </label>
    </div>
  );
}
