import {MessageCircle} from 'lucide-react';
import {buildGeneralWhatsAppUrl} from '../../utils/whatsapp';

interface WhatsAppButtonProps {
  href?: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'solid' | 'subtle' | 'media';
  fullWidth?: boolean;
  className?: string;
}

export function WhatsAppButton({
  href,
  label = 'WhatsApp',
  size = 'md',
  variant = 'solid',
  fullWidth = false,
  className = '',
}: WhatsAppButtonProps) {
  const url = href || buildGeneralWhatsAppUrl();

  const sizeClasses = {
    sm: 'px-3.5 py-2 text-xs gap-1.5 min-h-[38px]',
    md: 'px-4 py-2.5 text-sm gap-2 min-h-[42px]',
    lg: 'px-6 py-3.5 text-sm gap-2 min-h-[48px]',
  }[size];

  const variantClasses =
    variant === 'solid'
      ? 'bg-emerald-600 text-white hover:bg-emerald-500'
      : variant === 'media'
        ? 'border border-emerald-400/50 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25'
        : 'border border-emerald-600/40 bg-emerald-600/10 text-emerald-800 hover:bg-emerald-600/20 dark:border-emerald-500/35 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20';

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-md font-semibold transition-colors whitespace-nowrap shrink-0 ${sizeClasses} ${variantClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-black/40 transition-transform duration-150 hover:scale-105 hover:bg-emerald-500 sm:h-auto sm:w-auto sm:gap-2 sm:rounded-full sm:px-5 sm:py-3"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline">
        Consultar
      </span>
    </a>
  );
}
