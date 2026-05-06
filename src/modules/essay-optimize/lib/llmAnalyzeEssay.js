import { chatCompletion } from '../../../lib/llm/chatCompletion';
import { extractJsonPayload, normalizeSuggestions } from './normalizeSuggestions';

const SYSTEM = `你是资深商科留学文书顾问。用户会提交个人陈述/essay 草稿（可能中英混合）。
请从申请有效性角度给出 5～10 条可执行建议，覆盖：叙事主线、与目标项目的契合、量化成果、段落结构、语言与精简度等。
你必须只输出一个 JSON 对象（不要 Markdown，不要多余说明），格式如下：
{"suggestions":[{"id":"snake-id","level":"good|warn|info","title":"短标题（中文）","detail":"具体可改建议（中文）"}]}
level: good=亮点可保留；warn=需优先修改；info=可优化项。`;

/**
 * @param {string} essayText
 */
export async function analyzeEssayWithLlm(essayText) {
  const text = (essayText ?? '').trim();
  if (!text) {
    return [];
  }

  const userContent = `以下是文书草稿，请只输出 JSON 对象（含 suggestions 数组）：\n\n---\n${text.slice(0, 12000)}\n---`;

  let rawText;
  try {
    rawText = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: userContent },
      ],
      temperature: 0.35,
      responseFormatJson: true,
    });
  } catch {
    rawText = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: userContent },
      ],
      temperature: 0.35,
      responseFormatJson: false,
    });
  }

  const payload = extractJsonPayload(rawText);
  let parsed;
  try {
    parsed = JSON.parse(payload);
  } catch {
    throw new Error('LLM 返回无法解析为 JSON，请重试或更换模型');
  }

  const list = normalizeSuggestions(parsed);
  if (!list.length) {
    throw new Error('LLM 未返回有效建议条目');
  }
  return list;
}
