'use client';

interface PipelineSummaryProps {
  counts: {
    raw: number;
    developed: number;
    ready: number;
    posted: number;
  };
}

export function PipelineSummary({ counts }: PipelineSummaryProps) {
  return (
    <div className="mb-6 text-text-secondary text-sm">
      <span className="text-status-raw">{counts.raw} Raw</span>
      <span className="mx-2">·</span>
      <span className="text-status-developed">{counts.developed} Developed</span>
      <span className="mx-2">·</span>
      <span className="text-status-ready">{counts.ready} Ready</span>
      <span className="mx-2">·</span>
      <span className="text-status-posted">{counts.posted} Posted</span>
    </div>
  );
}
