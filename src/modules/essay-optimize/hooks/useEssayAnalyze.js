import { useState, useCallback, useEffect } from 'react';
import { loadJSON, saveJSON } from '../../../lib/storage';
import { getLlmEnv } from '../../../lib/llm/env';
import { analyzeEssay } from '../lib/analyzeEssay';
import { analyzeEssayWithLlm } from '../lib/llmAnalyzeEssay';

const STORAGE_KEY = 'bsap-essay-draft';
const MODE_KEY = 'bsap-essay-llm-mode';

function loadMode() {
  const v = loadJSON(MODE_KEY, 'auto');
  return v === 'llm' || v === 'local' || v === 'auto' ? v : 'auto';
}

export function useEssayDraft() {
  const [content, setContent] = useState(() => loadJSON(STORAGE_KEY, ''));
  const [suggestions, setSuggestions] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [lastAnalyzedAt, setLastAnalyzedAt] = useState(null);
  const [llmMode, setLlmModeState] = useState(() => loadMode());
  /** @type {'llm' | 'local' | null} */
  const [lastSource, setLastSource] = useState(null);
  const [analysisNote, setAnalysisNote] = useState(null);

  useEffect(() => {
    saveJSON(STORAGE_KEY, content);
  }, [content]);

  const setLlmMode = useCallback((mode) => {
    setLlmModeState(mode);
    saveJSON(MODE_KEY, mode);
  }, []);

  const analyze = useCallback(async () => {
    const trimmed = (content ?? '').trim();
    if (!trimmed) {
      setSuggestions(analyzeEssay(content));
      setLastSource('local');
      setAnalysisNote(null);
      setLastAnalyzedAt(new Date().toISOString());
      return;
    }

    setAnalyzing(true);
    setAnalysisNote(null);
    setLastSource(null);

    const { hasKey } = getLlmEnv();

    try {
      if (llmMode === 'local') {
        setSuggestions(analyzeEssay(content));
        setLastSource('local');
        setLastAnalyzedAt(new Date().toISOString());
        return;
      }

      if (llmMode === 'llm') {
        if (!hasKey) {
          throw new Error('当前为「仅 LLM」，但未配置环境变量 VITE_LLM_API_KEY。请在项目根目录创建 .env.local。');
        }
        const list = await analyzeEssayWithLlm(content);
        setSuggestions(list);
        setLastSource('llm');
        setLastAnalyzedAt(new Date().toISOString());
        return;
      }

      // auto
      if (hasKey) {
        try {
          const list = await analyzeEssayWithLlm(content);
          setSuggestions(list);
          setLastSource('llm');
          setLastAnalyzedAt(new Date().toISOString());
          return;
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'LLM 调用失败';
          setSuggestions(analyzeEssay(content));
          setLastSource('local');
          setAnalysisNote(`${msg}（已自动改用本地规则）`);
          setLastAnalyzedAt(new Date().toISOString());
          return;
        }
      }

      setSuggestions(analyzeEssay(content));
      setLastSource('local');
      setAnalysisNote('未配置 VITE_LLM_API_KEY，已使用本地规则。配置后可调用真实模型。');
      setLastAnalyzedAt(new Date().toISOString());
    } catch (e) {
      const msg = e instanceof Error ? e.message : '分析失败';
      setAnalysisNote(msg);
      setSuggestions([]);
      setLastSource(null);
    } finally {
      setAnalyzing(false);
    }
  }, [content, llmMode]);

  const clearDraft = useCallback(() => {
    setContent('');
    setSuggestions([]);
    setLastAnalyzedAt(null);
    setLastSource(null);
    setAnalysisNote(null);
  }, []);

  return {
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
    llmConfigured: getLlmEnv().hasKey,
  };
}
