import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { COLLECTION_CATEGORIES, VEHICLES } from '../data/vehicles';
import { WHATSAPP_DISPLAY } from '../utils/whatsapp';

export function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer className="bg-[var(--bg-canvas)] border-t border-[var(--border-hairline)] pt-16 pb-28 md:pb-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[var(--border-hairline)]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] flex items-center justify-center">
                <span className="font-display font-bold text-sm tracking-wider text-[var(--accent)]">
                  KR
                </span>
              </div>
              <div>
                <div className="font-display font-semibold text-base tracking-[0.2em] text-[var(--text-primary)]">
                  KUMAR RENTALS
                </div>
                <div className="text-[10px] tracking-[0.24em] text-[var(--accent)] uppercase">
                  Drive With Confidence.
                </div>
              </div>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xs">
              Curated automobiles maintained to showroom standards for city commutes, executive travel, and family escapes.
            </p>
            <p className="text-xs font-mono tracking-[0.14em] uppercase text-[var(--accent)]">
              Rentals Start From Just ₹1,200/-
            </p>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Serving Ulhasnagar · Ambernath · Kalyan · Badlapur · Mumbai Coming Soon
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5">
              {COLLECTION_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="/#fleet"
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {cat.id}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">
              Featured Fleet
            </h3>
            <ul className="space-y-2.5">
              {VEHICLES.slice(0, 6).map((v) => (
                <li key={v.id}>
                  <Link
                    to={`/vehicle/${v.slug}`}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{v.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Concierge Desk
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Select your travel dates and connect directly with our WhatsApp concierge.
            </p>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--accent)] hover:opacity-80 transition-opacity text-left cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </button>
              <a
                href="tel:+918237446575"
                className="inline-flex items-center gap-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call: {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} KUMAR RENTALS. All rights reserved.</p>
          <p className="tracking-[0.16em] uppercase">DRIVE WITH CONFIDENCE.</p>
        </div>
      </div>
    </footer>
  );
}
