# entreluz — chat con una API de IA real

Prototipo de interfaz de chat hecho con **Next.js 16 (App Router)**, **TypeScript** y **Tailwind CSS** que habla con un modelo de lenguaje real a través de **Groq** y deja a la vista el consumo de tokens.

## Qué hace

- Chat donde escribes mensajes y recibes respuestas del modelo, con mensajes del usuario y de la IA diferenciados.
- Envía **el historial completo** en cada petición (la API no guarda memoria entre llamadas).
- Muestra "Pensando…" mientras espera y mensajes de error comprensibles si algo falla (clave inválida, límite de uso, sin conexión…).
- **Panel de uso**: tokens de prompt enviados, tokens de completado recibidos y total combinado, acumulados durante toda la sesión. Se leen del objeto `usage` de cada respuesta.
- **Métricas extra** de la última respuesta: modelo, tiempo de respuesta y tokens por segundo.
- La conversación **sobrevive a recargar la página** (`localStorage`) y se puede borrar con el botón "Borrar conversación".

## Cómo ejecutarlo

1. `npm install`
2. Crea una cuenta gratuita en https://console.groq.com/ y genera una API Key.
3. Copia `.env.example` como `.env.local` y pon tu clave:
   ```
   GROQ_API_KEY=gsk_tu_clave
   ```
   Opcional: `GROQ_MODEL` para elegir el modelo (por defecto `qwen/qwen3.8-27b`).
4. `npm run dev` y abre http://localhost:3000

El archivo `.env.local` está en el `.gitignore`: la clave nunca se sube a GitHub.

## Decisiones

- **La llamada a Groq se hace con `fetch` desde el servidor** (`app/api/chat/route.ts`), con las cabeceras `Authorization: Bearer <clave>` y `Content-Type: application/json` escritas a mano, sin SDK. Así la clave se llama `GROQ_API_KEY` (sin `NEXT_PUBLIC_`) y nunca llega al navegador, donde cualquiera podría verla.
- El navegador llama a `/api/chat` con `fetch` y `async/await`; el servidor reenvía la petición a Groq y devuelve el texto, el `usage` y las métricas.
- Si el modelo devuelve su razonamiento entre `<think>…</think>`, se oculta.
- El estado vive en `useState` dentro del hook `useChat`; `useEffect` carga y guarda el historial en `localStorage`.
- El diseño parte de una interfaz generada con v0.dev (paleta cálida y estética tranquila de "entreluz"), simplificada a una sola conversación con panel lateral de métricas.

## Estructura

```
app/            página, layout y ruta del servidor (api/chat)
components/     ChatApp, MessageList, MessageBubble, ChatComposer, StatsPanel...
hooks/          useChat (mensajes, carga, error, persistencia)
lib/            groq (respuesta y errores), chatApi, stats, storage
types/          chat.ts
```
