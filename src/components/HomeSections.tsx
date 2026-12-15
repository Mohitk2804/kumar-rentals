import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import type { CollectionCategory } from '../data/vehicles';
import { COLLECTION_CATEGORIES, VEHICLES } from '../data/vehicles';
import { SERVICE_CITIES, WHATSAPP_DISPLAY } from '../utils/whatsapp';
import { ColourSelector } from './ColourSelector';
import { VehicleCard } from './VehicleCard';
import { WhatsAppBookingButton } from './WhatsAppBookingButton';

interface HomeSectionsProps {
  fleetCategory: CollectionCategory | 'All';
  onSelectFleetCategory: (cat: CollectionCategory | 'All') => void;
}

const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Select Vehicle & Finish',
    description:
      'Browse our 15-vehicle collection, compare specifications, and pick your preferred exterior colour.',
  },
  {
    step: '02',
    title: 'Pick City & Travel Dates',
    description:
      'Choose Ulhasnagar, Ambernath, Kalyan, or Badlapur along with your pickup & return dates.',
  },
  {
    step: '03',
    title: 'Drive With Confidence',
    description:
      'Send the pre-filled WhatsApp inquiry to +91 8237446575 for instant concierge confirmation.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'Which cities does Kumar Rentals currently serve?',
    answer:
      'We currently serve Ulhasnagar, Ambernath, Kalyan, and Badlapur exclusively. Mumbai service is coming soon.',
  },
  {
    question: 'How do I book a vehicle with Kumar Rentals?',
    answer:
      'Tap any booking button, choose your pickup city (Ulhasnagar, Ambernath, Kalyan, or Badlapur) and travel dates, then continue to WhatsApp (+91 8237446575) with your details pre-filled.',
  },
  {
    question: 'What is the starting rental price?',
    answer:
      'Rentals start from just ₹1,200/-. Exact quotes depend on your selected vehicle, dates, and schedule, shared promptly on WhatsApp.',
  },
  {
    question: 'Are automatic and 7-seater vehicles available?',
    answer:
      'Yes. We offer 7-Seaters (Maruti Suzuki Ertiga, Toyota Innova Crysta), Automatics (Tata Nexon, Hyundai Venue), 4-Seater sedans/hatchbacks, and flagship SUVs.',
  },
];

export function HomeSections({ fleetCategory, onSelectFleetCategory }: HomeSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [spotlightId, setSpotlightId] = useState<string>(VEHICLES[13].id); // Tata Harrier default spotlight
  const [spotlightColorMap, setSpotlightColorMap] = useState<Record<string, string>>({});
  const [spotlightView, setSpotlightView] = useState<'exterior' | 'interior'>('exterior');
  const { openBooking } = useBooking();

  const visibleVehicles =
    fleetCategory === 'All' ? VEHICLES : VEHICLES.filter((v) => v.category === fleetCategory);

  const spotlightVehicle = VEHICLES.find((v) => v.id === spotlightId) ?? VEHICLES[0];
  const spotlightColorId = spotlightColorMap[spotlightVehicle.id] ?? spotlightVehicle.colors[0].id;
  const spotlightColor =
    spotlightVehicle.colors.find((c) => c.id === spotlightColorId) ?? spotlightVehicle.colors[0];

  const handleCategoryJump = (cat: CollectionCategory) => {
    onSelectFleetCategory(cat);
    const el = document.getElementById('fleet');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      {/* =====================================================================
          INTERACTIVE FLAGSHIP SPOTLIGHT (PORSCHE-STYLE SPLIT CONFIGURATOR)
         ===================================================================== */}
      <section className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14 pt-20">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[var(--accent)]">
              02 — Interactive Configurator
            </span>
            <h2 className="mt-2 font-display font-semibold text-4xl sm:text-5xl tracking-[-0.03em] text-[var(--text-primary)]">
              Curated Spotlight
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md">
            Switch models, inspect exterior finishes or cabin interiors, and reserve with your exact dates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {/* Left: Full-Bleed HD Photography Stage */}
          <div className="lg:col-span-7 relative bg-[#06070B] min-h-[300px] sm:min-h-[460px] flex flex-col justify-between">
            <img
              src={spotlightView === 'exterior' ? spotlightColor.image : spotlightVehicle.interiorImage}
              alt={`${spotlightVehicle.name} ${spotlightView}`}
              className="w-full h-full object-cover object-center absolute inset-0 transition-opacity duration-500"
            />
            <div className="relative z-10 p-5 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-[0.18em] text-white">
                {spotlightVehicle.category}
              </span>
              <div className="inline-flex rounded-full bg-black/70 backdrop-blur-md border border-white/15 p-1">
                <button
                  type="button"
                  onClick={() => setSpotlightView('exterior')}
                  className={`px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                    spotlightView === 'exterior' ? 'bg-white text-black font-semibold' : 'text-white/75'
                  }`}
                >
                  Exterior
                </button>
                <button
                  type="button"
                  onClick={() => setSpotlightView('interior')}
                  className={`px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                    spotlightView === 'interior' ? 'bg-white text-black font-semibold' : 'text-white/75'
                  }`}
                >
                  Interior
                </button>
              </div>
            </div>
          </div>

          {/* Right: Configurator Panel */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                  {spotlightVehicle.manufacturer}
                </div>
                <h3 className="mt-1 font-display font-semibold text-3xl sm:text-4xl text-[var(--text-primary)]">
                  {spotlightVehicle.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {spotlightVehicle.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Seating
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)]">
                    <Users className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{spotlightVehicle.seatingCapacity}</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Transmission
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--text-primary)] truncate">
                    {spotlightVehicle.transmission}
                  </div>
                </div>
              </div>

              <ColourSelector
                colors={spotlightVehicle.colors}
                selectedColorId={spotlightColor.id}
                onSelect={(cId) => {
                  setSpotlightView('exterior');
                  setSpotlightColorMap((prev) => ({ ...prev, [spotlightVehicle.id]: cId }));
                }}
                size="md"
              />
            </div>

            <div className="space-y-3 pt-4 border-t border-[var(--border-hairline)]">
              <div className="grid grid-cols-2 gap-3">
                <WhatsAppBookingButton
                  vehicleName={spotlightVehicle.name}
                  colorName={spotlightColor.name}
                  label="BOOK THIS CAR"
                  className="rounded-full"
                />
                <Link
                  to={`/vehicle/${spotlightVehicle.slug}?color=${spotlightColor.id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] hover:border-[var(--accent)] text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-primary)] min-h-[46px]"
                >
                  <span>Full Specs</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Quick Switcher Strip */}
        <div className="mt-4 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2">
          {VEHICLES.map((v) => {
            const active = v.id === spotlightVehicle.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setSpotlightId(v.id);
                  setSpotlightView('exterior');
                }}
                className={`shrink-0 px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-[0.14em] border transition-all cursor-pointer min-h-[42px] ${
                  active
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)] font-semibold'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
                }`}
              >
                {v.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          OPERATING CORRIDOR (ULHASNAGAR, AMBERNATH, KALYAN, BADLAPUR)
         ===================================================================== */}
      <section id="service-area" className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="lg:col-span-5 p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.26em] text-[var(--accent)]">
                03 — Operating Corridor
              </div>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[var(--text-primary)] leading-[1.06]">
                Serving the{' '}
                <span className="font-serif italic font-normal text-[var(--accent)]">
                  Central Corridor.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Currently serving exclusively across four key hubs—with Mumbai launching next.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--accent)]">
                  Next Expansion
                </div>
                <div className="font-display font-semibold text-lg tracking-wide text-[var(--text-primary)]">
                  MUMBAI — COMING SOON
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] font-mono text-[10px] uppercase tracking-[0.18em]">
                Soon
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2">
            {SERVICE_CITIES.map((city, idx) => (
              <button
                key={city}
                type="button"
                onClick={() => openBooking()}
                className="group p-8 sm:p-10 text-left border-b sm:odd:border-r border-[var(--border-hairline)] last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 hover:bg-[var(--bg-elevated)] transition-colors flex flex-col justify-between gap-6 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--text-muted)]">0{idx + 1}</span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-emerald-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Active Now
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 font-display font-semibold text-2xl sm:text-3xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    <MapPin className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{city}</span>
                  </div>
                  <div className="mt-2 text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                    Book in {city} →
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          COMPLETE 15-VEHICLE HD GALLERY
         ===================================================================== */}
      <section id="fleet" className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-hairline)] mb-10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[var(--accent)]">
              04 — Complete Inventory · 15 Models
            </span>
            <h2 className="mt-2 font-display font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] text-[var(--text-primary)]">
              Explore Our Fleet
            </h2>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Filter fleet by collection"
          >
            <button
              type="button"
              role="tab"
              aria-selected={fleetCategory === 'All'}
              onClick={() => onSelectFleetCategory('All')}
              className={`shrink-0 px-4 py-2.5 rounded-full text-[11px] font-mono uppercase tracking-[0.16em] border transition-all cursor-pointer min-h-[42px] ${
                fleetCategory === 'All'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)] font-semibold'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
              }`}
            >
              All ({VEHICLES.length})
            </button>
            {COLLECTION_CATEGORIES.map((cat) => {
              const active = fleetCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectFleetCategory(cat.id)}
                  className={`shrink-0 px-4 py-2.5 rounded-full text-[11px] font-mono uppercase tracking-[0.16em] border transition-all cursor-pointer min-h-[42px] ${
                    active
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)] font-semibold'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {visibleVehicles.map((vehicle, idx) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} index={idx} />
          ))}
        </div>
      </section>

      {/* COLLECTION CATEGORIES */}
      <section id="collections" className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14 scroll-mt-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {COLLECTION_CATEGORIES.map((cat, idx) => {
            const count = VEHICLES.filter((v) => v.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryJump(cat.id)}
                className="group text-left p-8 border-b lg:border-b-0 sm:odd:border-r lg:border-r last:border-r-0 last:border-b-0 border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)] transition-colors flex flex-col justify-between gap-8 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                    <span>0{idx + 1}</span>
                    <span className="text-[var(--accent)]">{count} Models</span>
                  </div>
                  <h3 className="mt-5 font-display font-semibold text-2xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {cat.id}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  <span>Browse {cat.shortTitle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* BOOKING STEPS */}
      <section className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14">
        <div className="mb-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[var(--accent)]">
            05 — Concierge Protocol
          </span>
          <h2 className="mt-2 font-display font-semibold text-3xl sm:text-4xl text-[var(--text-primary)]">
            Simple Booking Process
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {BOOKING_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-8 border-b md:border-b-0 md:border-r last:border-r-0 last:border-b-0 border-[var(--border-hairline)] space-y-4"
            >
              <span className="font-mono text-2xl text-[var(--accent)]">{item.step}</span>
              <h3 className="font-display font-semibold text-xl text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 sm:p-12 lg:p-16">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[var(--accent)]">
              About Kumar Rentals
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl tracking-[-0.02em] text-[var(--text-primary)] leading-tight">
              Precision Mobility.{' '}
              <span className="font-serif italic font-normal text-[var(--accent)]">
                Personal Concierge.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Kumar Rentals delivers curated, showroom-maintained automobiles across Ulhasnagar, Ambernath, Kalyan, and Badlapur—with Mumbai launching soon. From nimble city hatchbacks to commanding 7-seaters and flagship SUVs, every vehicle is prepared so you can drive with confidence.
            </p>
            <div className="flex flex-wrap gap-5 pt-2">
              {['Rentals From ₹1,200/-', 'Ulhasnagar · Ambernath · Kalyan · Badlapur', 'Mumbai Coming Soon'].map(
                (point) => (
                  <span
                    key={point}
                    className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--accent)]"
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{point}</span>
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[#08090C] aspect-[16/10]">
              <img
                src="/vehicles/ertiga-magma-grey.jpg"
                alt="Kumar Rentals Showroom Vehicle"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14 scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[var(--accent)]">
              Questions & Clarity
            </span>
            <h2 className="mt-2 font-display font-semibold text-3xl sm:text-4xl text-[var(--text-primary)]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer min-h-[64px]"
                  >
                    <span className="font-display font-medium text-base sm:text-lg text-[var(--text-primary)]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[var(--accent)] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-sm text-[var(--text-secondary)] leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-14">
        <div className="rounded-3xl border border-[var(--accent)]/40 bg-[var(--bg-surface)] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[var(--accent)]">
              Direct Concierge · {WHATSAPP_DISPLAY}
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[var(--text-primary)]">
              Reserve Your Drive Across Ulhasnagar, Ambernath, Kalyan & Badlapur
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Pick your city and travel dates, then connect directly on WhatsApp. Rentals start from just ₹1,200/-.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <WhatsAppBookingButton label="SELECT DATE & BOOK" className="rounded-full w-full sm:w-auto" />
            <a
              href="tel:+918237446575"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[var(--border-hairline)] hover:border-[var(--accent)] text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors min-h-[46px]"
            >
              <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
