import type { VehicleColor } from '../data/vehicles';

interface ColourSelectorProps {
  colors: VehicleColor[];
  selectedColorId: string;
  onSelect: (colorId: string) => void;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function ColourSelector({
  colors,
  selectedColorId,
  onSelect,
  size = 'md',
  showLabel = true,
}: ColourSelectorProps) {
  const activeColor = colors.find((c) => c.id === selectedColorId) ?? colors[0];

  const swatchDimensions = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8 sm:w-9 sm:h-9',
    lg: 'w-10 h-10',
  };

  return (
    <div className="flex flex-col gap-2">
      {showLabel && activeColor && (
        <div className="flex items-center justify-between gap-2 text-xs tracking-[0.14em] uppercase">
          <span className="text-[var(--text-muted)]">Exterior Finish</span>
          <span className="text-[var(--text-primary)] font-medium">{activeColor.name}</span>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2.5" role="radiogroup" aria-label="Select exterior colour">
        {colors.map((color) => {
          const isSelected = color.id === activeColor?.id;
          return (
            <button
              key={color.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`Select ${color.name}`}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(color.id);
              }}
              className={`group relative flex items-center justify-center rounded-full p-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] min-w-[40px] min-h-[40px] cursor-pointer ${
                isSelected
                  ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg-surface)]'
                  : 'ring-1 ring-[var(--border-hairline)] hover:ring-[var(--text-muted)]'
              }`}
            >
              <span
                className={`${swatchDimensions[size]} rounded-full shadow-inner border border-black/15 dark:border-white/20 block transition-transform duration-200 group-hover:scale-105`}
                style={{
                  background: `radial-gradient(circle at 30% 25%, ${color.metallicAccent} 0%, ${color.hex} 70%, #0A0D12 100%)`,
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
