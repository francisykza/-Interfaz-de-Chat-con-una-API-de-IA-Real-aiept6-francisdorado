import type { ChatMessage } from "@/types/chat";

const STORAGE_KEY = "entreluz-chat-v1";

export const loadMessages = (): ChatMessage[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as ChatMessage[]) : [];
  } catch {
    return [];
  }
};

export const saveMessages = (messages: ChatMessage[]) => {
  try {
    if (messages.length === 0) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // Sin almacenamiento disponible: el chat sigue funcionando sin persistencia.
  }
};
