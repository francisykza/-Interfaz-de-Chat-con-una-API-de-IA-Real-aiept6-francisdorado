"use client";

import { useEffect, useRef } from "react";
import { EmptyState } from "./EmptyState";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import type { ChatMessage } from "@/types/chat";

interface Props {
  messages: ChatMessage[];
  loading: boolean;
  onPick: (text: string) => void;
}

export const MessageList = ({ messages, loading, onPick }: Props) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-5 sm:px-8">
      {messages.length === 0 && !loading && <EmptyState onPick={onPick} />}
      {messages.map((m) => (
        <MessageBubble key={m.id} message={m} />
      ))}
      {loading && <TypingIndicator />}
      <div ref={endRef} />
    </div>
  );
};
