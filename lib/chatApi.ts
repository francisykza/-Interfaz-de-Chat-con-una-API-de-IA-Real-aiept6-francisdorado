import type { ChatMessage, ChatReply } from "@/types/chat";

export const requestReply = async (history: ChatMessage[]): Promise<ChatReply> => {
  let response: Response;
  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: history.map(({ role, content }) => ({ role, content })),
      }),
    });
  } catch {
    throw new Error("No se pudo conectar. Comprueba tu conexión a internet.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error ?? "Algo salió mal. Inténtalo de nuevo.");
  return data as ChatReply;
};
