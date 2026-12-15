import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useBooking } from '../context/BookingContext';
import type { ServiceCity } from '../utils/whatsapp';
import {
  buildWhatsAppMessage,
  getWhatsAppBookingUrl,
  SERVICE_CITIES,
  WHATSAPP_DISPLAY,
} from '../utils/whatsapp';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingModal() {
  const { request, closeBooking } = useBooking();
  const today = getTodayIso();
  const [pickupCity, setPickupCity] = useState<ServiceCity>('Ulhasnagar');
  const [pickupDate, setPickupDate] = useState<string>(today);
  const [returnDate, setReturnDate] = useState<string>('');

  useEffect(() => {
    if (request) {
      setPickupDate(today);
      setReturnDate('');
    }
  }, [request, today]);

  if (!request) return null;

  const whatsappUrl = getWhatsAppBookingUrl(
    request.vehicleName,
    request.colorName,
    pickupDate,
    returnDate,
    pickupCity,
  );
  const previewText = buildWhatsAppMessage(
    request.vehicleName,
    request.colorName,
    pickupDate,
    returnDate,
    pickupCity,
  );

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/75 backdrop-blur-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        onClick={closeBooking}
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 28 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full sm:max-w-xl bg-[var(--bg-surface)] text-[var(--text-primary)] border-t sm:border border-[var(--border-hairline)] p-6 sm:p-9 shadow-2xl space-y-6"
        >
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.26em] text-[var(--accent)]">
                Concierge Dispatch · {WHATSAPP_DISPLAY}
              </div>
              <h2 id="booking-modal-title" className="mt-1.5 font-display font-semibold text-2xl sm:text-3xl tracking-tight">
                {request.vehicleName ? request.vehicleName : 'Reserve Your Drive'}
              </h2>
              {request.colorName && (
                <p className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-[0.16em] mt-1">
                  Finish — {request.colorName}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={closeBooking}
              aria-label="Close booking dialog"
              className="w-10 h-10 border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* City Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Pickup Zone</span>
              </span>
              <span className="text-[var(--text-muted)]">Mumbai Coming Soon</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SERVICE_CITIES.map((city) => {
                const active = pickupCity === city;
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setPickupCity(city)}
                    className={`py-2.5 px-3 text-xs font-display font-medium uppercase tracking-[0.12em] border transition-all cursor-pointer min-h-[42px] ${
                      active
                        ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-2">
              <span className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Pickup Date</span>
              </span>
              <input
                type="date"
                min={today}
                value={pickupDate}
                onChange={(e) => {
                  const val = e.target.value;
                  setPickupDate(val);
                  if (returnDate && val && returnDate < val) {
                    setReturnDate(val);
                  }
                }}
                className="w-full px-4 py-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
              />
            </label>

            <label className="block space-y-2">
              <span className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <Calendar className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                <span>Return Date (Optional)</span>
              </span>
              <input
                type="date"
                min={pickupDate || today}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full px-4 py-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
              />
            </label>
          </div>

          {/* Live Message Preview */}
          <div className="p-4 bg-[var(--bg-elevated)] border-l-2 border-[var(--accent)] space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--text-muted)]">
              WhatsApp Dispatch Preview
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              “{previewText}”
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeBooking}
            className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-[var(--accent)] text-[var(--accent-contrast)] font-display font-semibold text-xs sm:text-sm uppercase tracking-[0.18em] hover:brightness-110 transition-all min-h-[52px]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Continue to WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
