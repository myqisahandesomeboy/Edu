/** @typedef {{ id: string, level: 'good' | 'warn' | 'info', title: string, detail: string }} Suggestion */

const LEVELS = new Set(['good', 'warn', 'info']);

/**
 * @param {unknown} raw
 * @returns {Suggestion[]}
 */
export function normalizeSuggestions(raw) {
  let arr = raw;
  if (typeof raw === 'string') {
    try {
      arr = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(arr)) {
    if (arr && typeof arr === 'object' && Array.isArray(arr.suggestions)) {
      arr = arr.suggestions;
    } else if (arr && typeof arr === 'object' && Array.isArray(arr.items)) {
      arr = arr.items;
    } else if (arr && typeof arr === 'object' && Array.isArray(arr.data)) {
      arr = arr.data;
    } else {
      return [];
    }
  }

  const out = [];
  arr.forEach((item, i) => {
    if (!item || typeof item !== 'object') return;
    const level = LEVELS.has(item.level) ? item.level : 'info';
    const title = String(item.title ?? '').trim() || `建议 ${i + 1}`;
    const detail = String(item.detail ?? item.body ?? '').trim() || '—';
    const id = String(item.id ?? `llm-${i}`).slice(0, 64);
    out.push({ id, level, title, detail });
  });
  return out;
}

/**
 * 从模型回复中提取 JSON（支持 markdown 代码块）
 * @param {string} text
 */
export function extractJsonPayload(text) {
  const s = text.trim();
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) return fence[1].trim();
  const i = s.indexOf('[');
  const j = s.lastIndexOf(']');
  if (i !== -1 && j > i) return s.slice(i, j + 1);
  const oi = s.indexOf('{');
  const oj = s.lastIndexOf('}');
  if (oi !== -1 && oj > oi) return s.slice(oi, oj + 1);
  return s;
}
