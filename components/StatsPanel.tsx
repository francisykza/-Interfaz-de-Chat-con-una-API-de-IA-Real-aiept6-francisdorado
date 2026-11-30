import { lastStats, sumUsage } from "@/lib/stats";
import type { ChatMessage } from "@/types/chat";

const Row = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex items-baseline justify-between gap-3 text-sm">
    <dt className="text-mute">{label}</dt>
    <dd className="font-medium">{value}</dd>
  </div>
);

export const StatsPanel = ({ messages }: { messages: ChatMessage[] }) => {
  const total = sumUsage(messages);
  const last = lastStats(messages);

  return (
    <div className="space-y-5">
      <section>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-widest text-mute">Tokens de la sesión</h2>
        <dl className="space-y-1.5">
          <Row label="Prompt enviados" value={total.promptTokens} />
          <Row label="Completado recibidos" value={total.completionTokens} />
          <Row label="Total combinado" value={total.totalTokens} />
        </dl>
      </section>
      <section>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-widest text-mute">Última respuesta</h2>
        {last ? (
          <dl className="space-y-1.5">
            <Row label="Modelo" value={last.model} />
            <Row label="Tiempo" value={`${(last.latencyMs / 1000).toFixed(2)} s`} />
            <Row label="Tokens por segundo" value={last.tokensPerSecond} />
          </dl>
        ) : (
          <p className="text-sm text-mute">Aún no hay respuestas.</p>
        )}
      </section>
    </div>
  );
};
