import { ArrowUpRight, Users } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Vehicle } from '../data/vehicles';
import { ColourSelector } from './ColourSelector';
import { WhatsAppBookingButton } from './WhatsAppBookingButton';

interface VehicleCardProps {
  vehicle: Vehicle;
  index?: number;
}

export function VehicleCard({ vehicle, index = 0 }: VehicleCardProps) {
  const [selectedColorId, setSelectedColorId] = useState(vehicle.colors[0].id);
  const activeColor = vehicle.colors.find((c) => c.id === selectedColorId) ?? vehicle.colors[0];
  const numLabel = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

  return (
    <article className="group rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[var(--accent)] hover:shadow-xl">
      <div>
        <Link
          to={`/vehicle/${vehicle.slug}?color=${activeColor.id}`}
          className="relative block aspect-[16/10] bg-[#08090C] overflow-hidden"
          aria-label={`Inspect ${vehicle.name} in ${activeColor.name}`}
        >
          <img
            src={activeColor.image}
            alt={`${vehicle.name} in ${activeColor.name}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
          />

          <div className="absolute top-0 left-0 px-3.5 py-2 bg-black/75 backdrop-blur-md border-b border-r border-white/15 font-mono text-[11px] tracking-[0.2em] text-[#DFBD82]">
            {numLabel}
          </div>

          <div className="absolute top-3 right-3 w-9 h-9 bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-colors">
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </div>
        </Link>

        <div className="p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--text-muted)]">
                {vehicle.manufacturer} · {vehicle.category.replace(' Collection', '')}
              </div>
              <Link to={`/vehicle/${vehicle.slug}?color=${activeColor.id}`}>
                <h3 className="mt-1.5 font-display font-semibold text-2xl tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {vehicle.name}
                </h3>
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-[var(--text-secondary)] py-2.5 border-y border-[var(--border-hairline)]">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{vehicle.seatingCapacity}</span>
            </span>
            <span className="truncate max-w-[180px] text-[var(--text-muted)]">
              {vehicle.transmission}
            </span>
          </div>

          <ColourSelector
            colors={vehicle.colors}
            selectedColorId={activeColor.id}
            onSelect={setSelectedColorId}
            size="sm"
          />
        </div>
      </div>

      <div className="px-6 pb-6 pt-1 grid grid-cols-2 gap-2.5">
        <Link
          to={`/vehicle/${vehicle.slug}?color=${activeColor.id}`}
          className="inline-flex items-center justify-center py-3 px-4 border border-[var(--border-hairline)] hover:border-[var(--accent)] text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors min-h-[46px]"
        >
          Specs & View
        </Link>
        <WhatsAppBookingButton
          vehicleName={vehicle.name}
          colorName={activeColor.name}
          label="BOOK"
          variant="compact"
          className="min-h-[46px]"
        />
      </div>
    </article>
  );
}
