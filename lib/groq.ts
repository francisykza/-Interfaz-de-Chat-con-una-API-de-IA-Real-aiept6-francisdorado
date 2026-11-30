import type { ChatReply, GroqResponse } from "@/types/chat";

export const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
export const DEFAULT_MODEL = "qwen/qwen3.6-27b";
export const SYSTEM_PROMPT =
  "Eres entreluz, un acompañante tranquilo y amable. Responde en español, con calidez y de forma breve.";

export const cleanReply = (text: string) =>
  text.replace(/<think>[\s\S]*?<\/think>/g, "").trim();

const round = (value: number) => Math.round(value * 10) / 10;

export const buildReply = (data: GroqResponse, model: string, latencyMs: number): ChatReply => {
  const usage = data.usage ?? {};
  const completionTokens = usage.completion_tokens ?? 0;
  const seconds = usage.completion_time && usage.completion_time > 0
    ? usage.completion_time
    : latencyMs / 1000;

  return {
    content: cleanReply(data.choices?.[0]?.message?.content ?? "") || "(Sin respuesta)",
    stats: {
      model: data.model ?? model,
      latencyMs,
      tokensPerSecond: seconds > 0 ? round(completionTokens / seconds) : 0,
      usage: {
        promptTokens: usage.prompt_tokens ?? 0,
        completionTokens,
        totalTokens: usage.total_tokens ?? 0,
      },
    },
  };
};

export const errorMessageFor = (status: number) => {
  if (status === 401 || status === 403) return "La clave de Groq no es válida. Revisa tu archivo .env.local.";
  if (status === 404) return "Groq no encuentra el modelo indicado. Revisa GROQ_MODEL.";
  if (status === 429) return "Has llegado al límite de uso de Groq. Espera un momento e inténtalo de nuevo.";
  if (status >= 500) return "Groq tiene problemas ahora mismo. Inténtalo de nuevo en unos minutos.";
  return "Groq no pudo procesar el mensaje. Inténtalo de nuevo.";
};
