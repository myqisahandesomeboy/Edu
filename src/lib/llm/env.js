/**
 * Vite 环境变量（必须以 VITE_ 前缀才能在浏览器端读取）：
 * - VITE_LLM_API_KEY      API Key（勿提交仓库）
 * - VITE_LLM_BASE_URL     默认 https://api.openai.com/v1（千问/DeepSeek 等填对应兼容地址）
 * - VITE_LLM_MODEL        默认 gpt-4o-mini
 */

export function getLlmEnv() {
  const apiKey = import.meta.env.VITE_LLM_API_KEY?.trim() || '';
  const baseUrl = (
    import.meta.env.VITE_LLM_BASE_URL?.trim() || 'https://api.openai.com/v1'
  ).replace(/\/$/, '');
  const model = import.meta.env.VITE_LLM_MODEL?.trim() || 'gpt-4o-mini';

  return {
    apiKey,
    baseUrl,
    model,
    /** 浏览器直连时有 Key 即可发起请求（是否成功取决于对方是否允许跨域） */
    hasKey: Boolean(apiKey),
  };
}
