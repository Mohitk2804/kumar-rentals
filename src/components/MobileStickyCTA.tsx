import { MessageCircle } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

interface MobileStickyCTAProps {
  vehicleName?: string;
  colorName?: string;
}

export function MobileStickyCTA({ vehicleName, colorName }: MobileStickyCTAProps) {
  const { openBooking } = useBooking();

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[var(--bg-canvas)]/95 backdrop-blur-xl border-t border-[var(--border-hairline)] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-display font-medium uppercase tracking-[0.14em] text-[var(--accent)] truncate">
            {vehicleName ? vehicleName : 'Rentals From ₹1,200/-'}
          </div>
          <div className="text-[11px] text-[var(--text-muted)] truncate">
            {vehicleName && colorName ? `${colorName} · Select Date` : 'Select Date & Book'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => openBooking({ vehicleName, colorName })}
          className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-display font-semibold text-xs uppercase tracking-[0.12em] active:scale-95 transition-transform min-h-[44px]"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Book Now</span>
        </button>
      </div>
    </div>
  );
}
