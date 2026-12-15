import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, Moon, Phone, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { useTheme } from '../context/ThemeContext';
import { WHATSAPP_DISPLAY } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: '3D Atelier', href: '/#showcase-3d' },
  { label: 'Showroom', href: '/#fleet' },
  { label: 'Locations', href: '/#service-area' },
  { label: 'FAQ', href: '/#faq' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const [path, hash] = href.split('#');
    if (location.pathname !== (path || '/')) {
      navigate(href);
      return;
    }
    if (hash) {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--bg-canvas)]/90 backdrop-blur-2xl border-b border-[var(--border-hairline)] py-3.5'
            : 'bg-gradient-to-b from-[var(--bg-canvas)]/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            aria-label="Kumar Rentals Home"
          >
            <span className="font-display font-bold text-lg sm:text-xl tracking-[0.3em] uppercase text-[var(--text-primary)]">
              KUMAR<span className="text-[var(--accent)]">.</span>RENTALS
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-2 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="w-10 h-10 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 backdrop-blur-md text-[var(--text-primary)] hover:border-[var(--accent)] flex items-center justify-center transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => openBooking()}
              className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] hover:brightness-110 text-[11px] font-mono font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer min-h-[42px]"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book Now</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 text-[var(--text-primary)]"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 lg:hidden bg-[var(--bg-canvas)] pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav className="flex flex-col" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="flex items-center justify-between py-5 border-b border-[var(--border-hairline)] text-left font-display text-2xl tracking-[0.08em] uppercase text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">0{idx + 1}</span>
                </button>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-[var(--border-hairline)] flex flex-col gap-3">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                Serving Ulhasnagar · Ambernath · Kalyan · Badlapur
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openBooking();
                }}
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-mono font-semibold text-xs uppercase tracking-[0.18em] min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Reserve via WhatsApp</span>
              </button>
              <a
                href="tel:+918237446575"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] font-mono text-xs uppercase tracking-[0.18em] min-h-[48px]"
              >
                <Phone className="w-4 h-4" />
                <span>Call {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
