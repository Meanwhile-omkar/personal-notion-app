interface TagChipProps {
  label: string;
  active?: boolean;
  removable?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
}

export function TagChip({ label, active = false, removable = false, onClick, onRemove }: TagChipProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1 px-3 py-1 rounded-pill text-xs font-medium uppercase tracking-wider
        transition-smooth border
        ${
          active
            ? 'bg-accent-amber/20 border-accent-amber text-accent-amber'
            : 'bg-glass-bg border-glass-border text-text-secondary hover:border-accent-amber hover:text-accent-amber'
        }
        ${onClick ? 'cursor-pointer' : ''}
      `}
      onClick={onClick}
    >
      {label}
      {removable && onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-1 hover:text-accent-amber transition-smooth"
          aria-label="Remove tag"
        >
          ×
        </button>
      )}
    </span>
  );
}
