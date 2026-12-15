import { ArrowLeft, Car, Fuel, Settings2, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ColourSelector } from '../components/ColourSelector';
import { MobileStickyCTA } from '../components/MobileStickyCTA';
import { SpecificationSection } from '../components/SpecificationSection';
import { VehicleCard } from '../components/VehicleCard';
import { WhatsAppBookingButton } from '../components/WhatsAppBookingButton';
import { getVehicleBySlug, getVehiclesByCategory, VEHICLES } from '../data/vehicles';

export function VehicleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const vehicle = getVehicleBySlug(slug ?? '') ?? VEHICLES[0];

  const initialColorParam = searchParams.get('color');
  const [selectedColorId, setSelectedColorId] = useState<string>(
    vehicle.colors.some((c) => c.id === initialColorParam)
      ? (initialColorParam as string)
      : vehicle.colors[0].id,
  );
  const [viewMode, setViewMode] = useState<'exterior' | 'interior'>('exterior');

  useEffect(() => {
    const paramColor = searchParams.get('color');
    const valid = vehicle.colors.some((c) => c.id === paramColor);
    setSelectedColorId(valid ? (paramColor as string) : vehicle.colors[0].id);
    setViewMode('exterior');
  }, [vehicle, searchParams]);

  const activeColor =
    vehicle.colors.find((c) => c.id === selectedColorId) ?? vehicle.colors[0];

  const handleColorSelect = (colorId: string) => {
    setSelectedColorId(colorId);
    setViewMode('exterior');
    setSearchParams({ color: colorId }, { replace: true });
  };

  const relatedVehicles = getVehiclesByCategory(vehicle.category).filter(
    (v) => v.id !== vehicle.id,
  );

  return (
    <main className="pt-24 sm:pt-28 pb-24 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 space-y-16 sm:space-y-24">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#fleet"
            className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Fleet</span>
          </Link>
          <span className="text-[11px] font-display uppercase tracking-[0.2em] text-[var(--accent)]">
            {vehicle.category}
          </span>
        </div>

        {/* Pure HD Photography Stage & Booking Overview (NO 3D) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="relative border border-[var(--border-hairline)] bg-[#08090C] overflow-hidden aspect-[16/10]">
              <img
                src={viewMode === 'exterior' ? activeColor.image : vehicle.interiorImage}
                alt={
                  viewMode === 'exterior'
                    ? `${vehicle.name} in ${activeColor.name}`
                    : `${vehicle.name} interior cabin`
                }
                className="w-full h-full object-cover object-center transition-all duration-500"
              />
            </div>

            {/* Exterior / Interior Switcher */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setViewMode('exterior')}
                className={`p-3.5 border text-left transition-all cursor-pointer flex items-center gap-3 min-h-[64px] ${
                  viewMode === 'exterior'
                    ? 'bg-[var(--bg-surface)] border-[var(--accent)] text-[var(--text-primary)]'
                    : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <img
                  src={activeColor.image}
                  alt=""
                  className="w-16 h-10 object-cover shrink-0 bg-[#08090C]"
                />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
                    View 01
                  </div>
                  <div className="text-xs sm:text-sm font-display font-medium">Exterior Finish</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('interior')}
                className={`p-3.5 border text-left transition-all cursor-pointer flex items-center gap-3 min-h-[64px] ${
                  viewMode === 'interior'
                    ? 'bg-[var(--bg-surface)] border-[var(--accent)] text-[var(--text-primary)]'
                    : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <img
                  src={vehicle.interiorImage}
                  alt=""
                  className="w-16 h-10 object-cover shrink-0 bg-[#08090C]"
                />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
                    View 02
                  </div>
                  <div className="text-xs sm:text-sm font-display font-medium">Interior Cabin</div>
                </div>
              </button>
            </div>
          </div>

          {/* Right: Editorial Details & Date-Picker WhatsApp CTA */}
          <div className="lg:col-span-5 space-y-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div>
              <div className="text-xs font-display uppercase tracking-[0.2em] text-[var(--accent)]">
                {vehicle.manufacturer}
              </div>
              <h1 className="mt-2 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight">
                {vehicle.name}
              </h1>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {vehicle.bodyStyle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {vehicle.description}
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  <Users className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Seating</span>
                </div>
                <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {vehicle.seatingCapacity}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  <Settings2 className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Transmission</span>
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--text-primary)]">
                  {vehicle.transmission}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  <Fuel className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Fuel Type</span>
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--text-primary)]">
                  {vehicle.fuelType}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  <Car className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Body Style</span>
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--text-primary)] truncate">
                  {vehicle.bodyStyle}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
              <div className="text-[10px] font-display uppercase tracking-[0.18em] text-[var(--accent)]">
                Powertrain & Performance
              </div>
              <div className="mt-1 text-sm text-[var(--text-primary)]">{vehicle.engineSummary}</div>
            </div>

            <div className="pt-2 border-t border-[var(--border-hairline)]">
              <ColourSelector
                colors={vehicle.colors}
                selectedColorId={activeColor.id}
                onSelect={handleColorSelect}
                size="lg"
              />
            </div>

            <div className="pt-2 space-y-2.5">
              <WhatsAppBookingButton
                vehicleName={vehicle.name}
                colorName={activeColor.name}
                label="BOOK THIS CAR"
                fullWidth
              />
              <p className="text-center text-xs text-[var(--text-muted)]">
                Select your pickup & return dates before opening WhatsApp (+91 8237446575).
              </p>
            </div>
          </div>
        </section>

        <SpecificationSection vehicle={vehicle} />

        {relatedVehicles.length > 0 && (
          <section className="space-y-8 pt-4 border-t border-[var(--border-hairline)]">
            <div>
              <span className="text-[11px] font-display uppercase tracking-[0.22em] text-[var(--accent)]">
                Same Collection
              </span>
              <h2 className="mt-2 font-display font-semibold text-2xl sm:text-3xl text-[var(--text-primary)]">
                More from {vehicle.category}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {relatedVehicles.map((rel) => (
                <VehicleCard key={rel.id} vehicle={rel} />
              ))}
            </div>
          </section>
        )}
      </div>

      <MobileStickyCTA vehicleName={vehicle.name} colorName={activeColor.name} />
    </main>
  );
}
