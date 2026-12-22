import {Search, X} from 'lucide-react';

interface MotoSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function MotoSearch({
  value,
  onChange,
  placeholder = 'Buscar por marca, modelo o cilindrada…',
}: MotoSearchProps) {
  return (
    <div className="relative w-full">
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Buscar motos por marca o modelo"
        className="h-11 w-full rounded-md border border-line bg-surface pr-10 pl-10 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-orange-500 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Limpiar búsqueda"
          className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
