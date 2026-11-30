import { NextResponse } from "next/server";
import { DEFAULT_MODEL, GROQ_URL, SYSTEM_PROMPT, buildReply, errorMessageFor } from "@/lib/groq";
import type { GroqResponse } from "@/types/chat";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export const POST = async (request: Request) => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return fail("Falta la clave: crea el archivo .env.local con GROQ_API_KEY.", 500);

  const body = await request.json().catch(() => null);
  if (!Array.isArray(body?.messages) || body.messages.length === 0) {
    return fail("No hay mensajes que enviar.", 400);
  }

  const model = process.env.GROQ_MODEL || DEFAULT_MODEL;
  const startedAt = Date.now();

  try {
    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...body.messages],
      }),
    });

    if (!response.ok) return fail(errorMessageFor(response.status), response.status);

    const data = (await response.json()) as GroqResponse;
    return NextResponse.json(buildReply(data, model, Date.now() - startedAt));
  } catch {
    return fail("No se pudo contactar con Groq. Inténtalo de nuevo.", 502);
  }
};
