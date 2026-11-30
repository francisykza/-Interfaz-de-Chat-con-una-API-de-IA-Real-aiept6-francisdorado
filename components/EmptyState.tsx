const suggestions = ["Un lugar que me inspira…", "Una canción para hoy", "¿Qué tal tu día?"];

export const EmptyState = ({ onPick }: { onPick: (text: string) => void }) => (
  <div className="m-auto max-w-md space-y-4 text-center">
    <h2 className="font-serif text-2xl text-moss-dark">Los buenos momentos empiezan con un hola</h2>
    <p className="text-sm text-mute">Escribe algo o elige una idea para empezar.</p>
    <div className="flex flex-wrap justify-center gap-2">
      {suggestions.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onPick(s)}
          className="rounded-full border border-line bg-white px-3 py-1.5 text-sm hover:bg-leaf"
        >
          {s}
        </button>
      ))}
    </div>
  </div>
);
