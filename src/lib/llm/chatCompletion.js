import { getLlmEnv } from './env';

/**
 * OpenAI 兼容 POST /v1/chat/completions
 * @param {{ messages: Array<{role: string, content: string}>, temperature?: number, responseFormatJson?: boolean }} opts
 */
export async function chatCompletion({ messages, temperature = 0.35, responseFormatJson = false }) {
  const { apiKey, baseUrl, model } = getLlmEnv();
  if (!apiKey) {
    throw new Error('未配置 VITE_LLM_API_KEY');
  }

  const url = `${baseUrl}/chat/completions`;
  const body = {
    model,
    messages,
    temperature,
  };
  if (responseFormatJson) {
    body.response_format = { type: 'json_object' };
  }

  let res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    let detail = '';
    try {
      const errJson = await res.json();
      detail = errJson?.error?.message || JSON.stringify(errJson).slice(0, 200);
    } catch {
      detail = await res.text().catch(() => '');
    }
    throw new Error(`LLM 请求失败 (${res.status})${detail ? `: ${detail}` : ''}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== 'string') {
    throw new Error('LLM 返回格式异常');
  }
  return content;
}
