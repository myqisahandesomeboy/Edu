import EssayEditor from './components/EssayEditor';
import EssayLlmSettings from './components/EssayLlmSettings';
import SuggestionPanel from './components/SuggestionPanel';
import { useEssayDraft } from './hooks/useEssayAnalyze';

export default function EssayOptimizePage() {
  const {
    content,
    setContent,
    suggestions,
    analyzing,
    lastAnalyzedAt,
    analyze,
    clearDraft,
    llmMode,
    setLlmMode,
    lastSource,
    analysisNote,
    llmConfigured,
  } = useEssayDraft();

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">文书优化</h2>
      <p className="text-slate-600 mt-2 mb-4">
        初稿自动保存在本机浏览器。配置 OpenAI 兼容环境变量后，可在「智能」或「仅 LLM」模式下调用大模型；否则使用内置规则分析。
      </p>
      <EssayLlmSettings llmMode={llmMode} onLlmModeChange={setLlmMode} llmConfigured={llmConfigured} />
      <div className="grid gap-6 lg:grid-cols-[1fr_340px] mt-6">
        <EssayEditor
          value={content}
          onChange={setContent}
          onAnalyze={analyze}
          onClear={clearDraft}
          analyzing={analyzing}
        />
        <SuggestionPanel
          suggestions={suggestions}
          analyzing={analyzing}
          lastAnalyzedAt={lastAnalyzedAt}
          lastSource={lastSource}
          analysisNote={analysisNote}
        />
      </div>
    </div>
  );
}
