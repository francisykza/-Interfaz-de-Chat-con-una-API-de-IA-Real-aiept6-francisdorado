"use client";

import { useEffect, useState } from "react";
import { requestReply } from "@/lib/chatApi";
import { loadMessages, saveMessages } from "@/lib/storage";
import type { ChatMessage, ReplyStats, Role } from "@/types/chat";

const createMessage = (role: Role, content: string, stats?: ReplyStats): ChatMessage => ({
  id: crypto.randomUUID(),
  role,
  content,
  stats,
  time: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
});

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages(loadMessages());
      setHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (hydrated) saveMessages(messages);
  }, [hydrated, messages]);

  const sendMessage = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;

    const history = [...messages, createMessage("user", content)];
    setMessages(history);
    setLoading(true);
    setError(null);

    try {
      const reply = await requestReply(history);
      setMessages([...history, createMessage("assistant", reply.content, reply.stats)]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Algo salió mal. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
  };

  return { messages, loading, error, sendMessage, clearChat };
};
