"use client";

import { useState } from "react";

interface Props {
  disabled: boolean;
  onSend: (text: string) => void;
}

export const ChatComposer = ({ disabled, onSend }: Props) => {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || disabled) return;
    onSend(text);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-2xl items-center gap-2 rounded-2xl border border-line bg-white p-2"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe algo bonito…"
        aria-label="Mensaje"
        className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none"
      />
      <button
        type="submit"
        disabled={disabled || !text.trim()}
        className="rounded-xl bg-moss px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
      >
        Enviar
      </button>
    </form>
  );
};
