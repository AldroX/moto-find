import {AlertCircle, SearchX} from 'lucide-react';

interface EmptyStateProps {
  variant?: 'empty' | 'error';
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  variant = 'empty',
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const Icon = variant === 'error' ? AlertCircle : SearchX;

  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-line bg-surface px-6 py-16 text-center">
      <Icon
        className={`mb-4 h-10 w-10 ${variant === 'error' ? 'text-orange-600 dark:text-orange-400' : 'text-ink-muted'}`}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 rounded-md bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500 whitespace-nowrap"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
