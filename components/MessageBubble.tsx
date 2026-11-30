import type { ChatMessage } from "@/types/chat";

export const MessageBubble = ({ message }: { message: ChatMessage }) => {
  const isUser = message.role === "user";
  const { stats } = message;

  return (
    <div className={`flex max-w-[85%] flex-col gap-1 ${isUser ? "self-end items-end" : "self-start items-start"}`}>
      <p
        className={`whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-moss text-white"
            : "rounded-bl-sm border border-line bg-white text-ink"
        }`}
      >
        {message.content}
      </p>
      <span className="px-1 text-xs text-mute">
        {message.time}
        {stats && ` · ${(stats.latencyMs / 1000).toFixed(1)} s · ${stats.usage.totalTokens} tokens`}
      </span>
    </div>
  );
};
