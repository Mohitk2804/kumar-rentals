import { CheckCircle2, Shield, Sparkles } from 'lucide-react';
import type { Vehicle } from '../data/vehicles';

interface SpecificationSectionProps {
  vehicle: Vehicle;
}

export function SpecificationSection({ vehicle }: SpecificationSectionProps) {
  return (
    <section className="space-y-10" aria-label="Vehicle Specifications and Features">
      <div>
        <div className="text-[11px] font-display uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
          Technical Architecture
        </div>
        <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text-primary)] mb-6">
          Key Specifications
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicle.keySpecs.map((spec) => (
            <div
              key={spec.label}
              className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] flex flex-col justify-between gap-2"
            >
              <span className="text-[11px] font-display uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {spec.label}
              </span>
              <span className="font-display font-medium text-base sm:text-lg text-[var(--text-primary)]">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                Comfort & Convenience
              </h3>
              <p className="text-xs text-[var(--text-muted)]">Cabin ergonomics and touring refinement</p>
            </div>
          </div>
          <ul className="space-y-3">
            {vehicle.comfortFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center">
              <Shield className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                Safety & Protection
              </h3>
              <p className="text-xs text-[var(--text-muted)]">Active and passive occupant engineering</p>
            </div>
          </div>
          <ul className="space-y-3">
            {vehicle.safetyFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
