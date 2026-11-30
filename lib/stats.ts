import type { ChatMessage, ReplyStats, Usage } from "@/types/chat";

export const sumUsage = (messages: ChatMessage[]): Usage =>
  messages.reduce(
    (total, m) => ({
      promptTokens: total.promptTokens + (m.stats?.usage.promptTokens ?? 0),
      completionTokens: total.completionTokens + (m.stats?.usage.completionTokens ?? 0),
      totalTokens: total.totalTokens + (m.stats?.usage.totalTokens ?? 0),
    }),
    { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
  );

export const lastStats = (messages: ChatMessage[]): ReplyStats | undefined =>
  [...messages].reverse().find((m) => m.stats)?.stats;
