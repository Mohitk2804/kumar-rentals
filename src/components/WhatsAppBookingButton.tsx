import { MessageCircle } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

interface WhatsAppBookingButtonProps {
  vehicleName?: string;
  colorName?: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'compact';
  fullWidth?: boolean;
  className?: string;
}

export function WhatsAppBookingButton({
  vehicleName,
  colorName,
  label = 'BOOK THIS CAR',
  variant = 'primary',
  fullWidth = false,
  className = '',
}: WhatsAppBookingButtonProps) {
  const { openBooking } = useBooking();

  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 font-mono font-semibold tracking-[0.16em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] active:scale-[0.98] cursor-pointer min-h-[46px]';

  const variants = {
    primary:
      'bg-[var(--accent)] text-[var(--accent-contrast)] hover:brightness-110 px-7 py-3.5 text-xs',
    secondary:
      'bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90 px-7 py-3.5 text-xs',
    outline:
      'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] px-6 py-3.5 text-xs',
    compact:
      'bg-[var(--accent)] text-[var(--accent-contrast)] hover:brightness-110 px-5 py-2.5 text-[11px] min-h-[42px]',
  };

  return (
    <button
      type="button"
      onClick={() => openBooking({ vehicleName, colorName })}
      aria-label={
        vehicleName
          ? `Select date and book ${vehicleName}${colorName ? ` in ${colorName}` : ''} via WhatsApp`
          : 'Select date and book your ride via WhatsApp'
      }
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
