"use client";

import { ChatComposer } from "./ChatComposer";
import { ErrorBanner } from "./ErrorBanner";
import { MessageList } from "./MessageList";
import { StatsPanel } from "./StatsPanel";
import { useChat } from "@/hooks/useChat";

export const ChatApp = () => {
  const { messages, loading, error, sendMessage, clearChat } = useChat();

  return (
    <div className="flex h-dvh">
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-8">
          <h1 className="font-serif text-xl font-semibold text-moss-dark">entreluz</h1>
          <button
            type="button"
            onClick={clearChat}
            disabled={messages.length === 0}
            className="rounded-lg border border-line px-3 py-1.5 text-sm hover:bg-leaf disabled:opacity-40"
          >
            Borrar conversación
          </button>
        </header>
        <details className="border-b border-line px-4 py-2 lg:hidden">
          <summary className="cursor-pointer text-sm text-moss-dark">Consumo de tokens y métricas</summary>
          <div className="pt-3">
            <StatsPanel messages={messages} />
          </div>
        </details>
        <MessageList messages={messages} loading={loading} onPick={sendMessage} />
        <div className="px-4 pb-4 sm:px-8">
          {error && <ErrorBanner message={error} />}
          <ChatComposer disabled={loading} onSend={sendMessage} />
        </div>
      </div>
      <aside className="hidden w-72 shrink-0 border-l border-line bg-sand p-5 lg:block">
        <StatsPanel messages={messages} />
      </aside>
    </div>
  );
};
