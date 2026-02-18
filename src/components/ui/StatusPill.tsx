import { EntryStatus } from '@/types/entry';

interface StatusPillProps {
  status: EntryStatus;
  active?: boolean;
  onClick?: () => void;
}

const statusConfig = {
  raw: { label: 'Raw Idea', color: 'status-raw' },
  developed: { label: 'Developed', color: 'status-developed' },
  ready: { label: 'Ready to Post', color: 'status-ready' },
  posted: { label: 'Posted', color: 'status-posted' },
};

export function StatusPill({ status, active = false, onClick }: StatusPillProps) {
  const config = statusConfig[status];

  return (
    <button
      onClick={onClick}
      className={`
        px-3 py-1 rounded-pill text-xs font-medium transition-smooth
        ${active ? `bg-${config.color} text-background` : `bg-${config.color}/20 text-${config.color} border border-${config.color}/30`}
        ${onClick ? 'cursor-pointer hover:opacity-80' : ''}
      `}
      disabled={!onClick}
    >
      {config.label}
    </button>
  );
}

// Status dot for cards
export function StatusDot({ status }: { status: EntryStatus }) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-block w-2 h-2 rounded-full bg-${config.color}`}
      title={config.label}
    />
  );
}
