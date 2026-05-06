/** @typedef {{ id: string, level: 'good' | 'warn' | 'info', title: string, detail: string }} Suggestion */

/**
 * 本地启发式文书分析（无需后端）
 * @param {string} text
 * @returns {Suggestion[]}
 */
export function analyzeEssay(text) {
  const raw = text ?? '';
  const trimmed = raw.trim();
  /** 中英混合粗略字数：CJK 按字，英文按词 */
  const cjk = (raw.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = raw.trim().length
    ? raw
        .replace(/[\u4e00-\u9fff]/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length
    : 0;
  const wordEquiv = cjk + latinWords;

  const paragraphs = trimmed
    ? trimmed.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    : [];
  const paraCount = paragraphs.length;

  const hasDigit = /\d/.test(raw);
  const hasPercent = /%|\bpercent\b/i.test(raw);
  const firstPersonCn = /我|本人|自己的/.test(raw);
  const firstPersonEn = /\b(I|my|me)\b/i.test(raw);
  const programFit =
    /课程|项目|curriculum|faculty|professor|career|职业|资源|club|network/i.test(raw);
  const whySchool = /why\s+\w+|为何|为什么选择|与.*契合|align/i.test(raw);
  const longSentences = sentencesOverLength(raw, 45);

  /** @type {Suggestion[]} */
  const out = [];

  if (!trimmed) {
    out.push({
      id: 'empty',
      level: 'warn',
      title: '内容为空',
      detail: '请先粘贴或撰写文书正文，再进行分析。',
    });
    return out;
  }

  if (wordEquiv < 180) {
    out.push({
      id: 'short',
      level: 'warn',
      title: '篇幅偏短',
      detail: `当前约 ${wordEquiv} 字/词当量，多数 PS 需更充分展开动机与经历（建议 500+ 当量视项目要求调整）。`,
    });
  } else if (wordEquiv > 1200) {
    out.push({
      id: 'long',
      level: 'info',
      title: '篇幅较长',
      detail: '注意项目字数上限；可删减重复叙事，保留与职业目标强相关的证据链。',
    });
  } else {
    out.push({
      id: 'length-ok',
      level: 'good',
      title: '篇幅适中',
      detail: `约 ${wordEquiv} 字/词当量，注意对照学校官方字数要求微调。`,
    });
  }

  if (paraCount < 2) {
    out.push({
      id: 'structure',
      level: 'warn',
      title: '结构可加强',
      detail: '建议至少分为 2–4 段：动机与背景、关键经历、与项目契合、短期/长期目标。',
    });
  } else {
    out.push({
      id: 'structure-ok',
      level: 'good',
      title: '分段清晰',
      detail: `检测到 ${paraCount} 个段落，可再检查每段是否单一主题。`,
    });
  }

  if (!hasDigit && !hasPercent) {
    out.push({
      id: 'metrics',
      level: 'warn',
      title: '缺少量化信息',
      detail: '尝试加入规模、增长率、排名、金额、人数、百分比等可验证数据。',
    });
  } else {
    out.push({
      id: 'metrics-ok',
      level: 'good',
      title: '含量化线索',
      detail: '已检测到数字或百分比，确保每个数字都能支撑你的能力或影响。',
    });
  }

  if (!firstPersonCn && !firstPersonEn) {
    out.push({
      id: 'voice',
      level: 'info',
      title: '第一人称不明显',
      detail: '适当使用「我」或「I」明确个人选择与反思，避免过度被动语态。',
    });
  }

  if (!programFit) {
    out.push({
      id: 'fit',
      level: 'warn',
      title: '项目契合度可写得更具体',
      detail: '补充具体课程、师资、资源、职业服务或校友网络等，与自身目标逐条对应。',
    });
  } else if (!whySchool) {
    out.push({
      id: 'fit-partial',
      level: 'info',
      title: '可加强「Why school」',
      detail: '已有项目相关词汇，建议明确写出该校/项目独特之处与你的路径如何匹配。',
    });
  } else {
    out.push({
      id: 'fit-ok',
      level: 'good',
      title: '契合叙事较完整',
      detail: '继续保持学校特色与个人目标的因果链条。',
    });
  }

  if (longSentences > 3) {
    out.push({
      id: 'sentences',
      level: 'info',
      title: '长句偏多',
      detail: `约 ${longSentences} 句超过 45 词/字块，可适当拆句提升可读性。`,
    });
  }

  return out;
}

function sentencesOverLength(text, maxTokens) {
  const parts = text.split(/([。！？.!?]\s*)/);
  let count = 0;
  for (let i = 0; i < parts.length; i += 2) {
    const s = (parts[i] + (parts[i + 1] || '')).trim();
    if (!s) continue;
    const tokens = (s.match(/[\u4e00-\u9fff]|\b[\w']+\b/g) || []).length;
    if (tokens > maxTokens) count += 1;
  }
  if (count) return count;
  const chunks = text.split(/\n+/).filter(Boolean);
  return chunks.filter((c) => c.length > maxTokens * 2).length;
}
