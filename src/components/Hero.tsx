import { motion } from 'framer-motion';
import { ArrowDownRight, ChevronDown, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { getWhatsAppBookingUrl } from '../utils/whatsapp';

export function Hero() {
  const scrollToShowroom = () => {
    const el = document.getElementById('showroom');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label="Kumar Rentals Hero"
      className="relative min-h-[92svh] sm:min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#04060A] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Cinematic Layered Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle studio radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 50% 28%, rgba(20, 34, 62, 0.55) 0%, rgba(8, 13, 24, 0.8) 48%, #04060A 85%)',
          }}
        />
        {/* Hero flagship background image with dark vignette */}
        <img
          src="/vehicles/harrier-black.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-35 sm:opacity-45 scale-105 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-[#04060A]/55 to-[#04060A]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04060A]/90 via-transparent to-[#04060A]/60" />

        {/* Subtle champagne architectural light line */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF7A]/35 to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 my-auto py-8 sm:py-12">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#D4AF7A]/30 bg-[#080D18]/80 backdrop-blur-md mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF7A]" aria-hidden="true" />
            <span className="text-[11px] font-display uppercase tracking-[0.22em] text-[#E8CFA8]">
              KUMAR RENTALS · DRIVE WITH CONFIDENCE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
            className="font-display font-semibold tracking-[-0.02em] leading-[1.02] text-4xl sm:text-6xl lg:text-7xl text-[#F5F7FA]"
          >
            YOUR JOURNEY.
            <br />
            <span className="metallic-text">YOUR CHOICE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: 'easeOut' }}
            className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-[#C5CCD6] max-w-2xl leading-relaxed"
          >
            Discover a collection of vehicles designed for every journey, from everyday city drives to premium family escapes.
          </motion.p>

          {/* Prominent Starting Rental Banner */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26, ease: 'easeOut' }}
            className="mt-7 inline-flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl showroom-glass champagne-border-glow"
          >
            <ShieldCheck className="w-5 h-5 text-[#D4AF7A] shrink-0" aria-hidden="true" />
            <span className="font-display font-semibold text-sm sm:text-base tracking-[0.14em] uppercase text-[#E8CFA8]">
              RENTALS START FROM JUST ₹1,200/-
            </span>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: 'easeOut' }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <button
              type="button"
              onClick={scrollToShowroom}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#F5F7FA] text-[#04060A] hover:bg-[#E2E6EC] font-display font-semibold text-xs sm:text-sm uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer min-h-[50px]"
            >
              <span>EXPLORE OUR COLLECTION</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-[#D4AF7A] via-[#E8CFA8] to-[#C9A066] text-[#04060A] hover:brightness-110 font-display font-semibold text-xs sm:text-sm uppercase tracking-[0.14em] shadow-[0_12px_35px_-10px_rgba(212,175,122,0.5)] transition-all duration-300 min-h-[50px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>BOOK YOUR RIDE</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between text-xs text-[#8E98A8]">
        <div className="flex items-center gap-6">
          <span className="font-mono uppercase tracking-[0.18em]">15 Curated Models</span>
          <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#D4AF7A]/60" />
          <span className="hidden sm:inline font-mono uppercase tracking-[0.18em]">4 Signature Collections</span>
        </div>

        <button
          type="button"
          onClick={scrollToShowroom}
          className="inline-flex items-center gap-2 text-[#C5CCD6] hover:text-[#D4AF7A] transition-colors uppercase tracking-[0.2em] font-display text-[11px] cursor-pointer py-2"
          aria-label="Scroll to 3D Showroom"
        >
          <span>Enter 3D Showroom</span>
          <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
