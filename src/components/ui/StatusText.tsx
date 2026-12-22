import {CheckCircle2, Clock, XCircle} from 'lucide-react';
import type {MotoStatus} from '../../types/moto.types';
import {getStatusLabel} from '../../utils/formatters';

interface StatusTextProps {
  status: MotoStatus;
  className?: string;
}

export function StatusText({status, className = ''}: StatusTextProps) {
  const label = getStatusLabel(status);

  if (status === 'disponible') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 ${className}`}
      >
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (status === 'reservada') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 ${className}`}
      >
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted ${className}`}
    >
      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
