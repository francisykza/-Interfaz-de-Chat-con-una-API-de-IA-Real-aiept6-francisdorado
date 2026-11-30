export type Role = "user" | "assistant";

export interface Usage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface ReplyStats {
  model: string;
  latencyMs: number;
  tokensPerSecond: number;
  usage: Usage;
}

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  time: string;
  stats?: ReplyStats;
}

export interface ChatReply {
  content: string;
  stats: ReplyStats;
}

export interface GroqResponse {
  model?: string;
  choices?: { message?: { content?: string | null } }[];
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
    completion_time?: number;
  };
}
