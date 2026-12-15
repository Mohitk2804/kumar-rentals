import { useState } from 'react';
import { HomeSections } from '../components/HomeSections';
import { Homepage3DShowcase } from '../components/Homepage3DShowcase';
import { MobileStickyCTA } from '../components/MobileStickyCTA';
import type { CollectionCategory } from '../data/vehicles';

export function HomePage() {
  const [fleetCategory, setFleetCategory] = useState<CollectionCategory | 'All'>('All');

  return (
    <main className="bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* STEP DIRECTLY INSIDE THE 100SVH 3D SHOWROOM HALL (ERTIGA & CRETA) */}
      <Homepage3DShowcase />

      {/* SERVICE CORRIDOR TICKER */}
      <div className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-3.5 overflow-hidden select-none">
        <div className="flex w-max animate-marquee whitespace-nowrap text-[11px] font-mono uppercase tracking-[0.26em] text-[var(--text-secondary)]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span className="text-[var(--accent)] font-semibold">NOW SERVING EXCLUSIVELY</span>
              <span>•</span>
              <span>ULHASNAGAR</span>
              <span>•</span>
              <span>AMBERNATH</span>
              <span>•</span>
              <span>KALYAN</span>
              <span>•</span>
              <span>BADLAPUR</span>
              <span>•</span>
              <span className="text-[var(--accent)] font-semibold">MUMBAI COMING SOON</span>
              <span>•</span>
              <span>RENTALS START FROM ₹1,200/-</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* INTERACTIVE SHOWROOM BAY CONFIGURATOR + SERVICE CORRIDOR + ALL 15 VEHICLES */}
      <HomeSections
        fleetCategory={fleetCategory}
        onSelectFleetCategory={setFleetCategory}
      />

      <MobileStickyCTA />
    </main>
  );
}
