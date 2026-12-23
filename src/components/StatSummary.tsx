import type { ReactNode } from 'react';

export type StatEntry = { label: string; value: ReactNode };

export function StatSummary({ entries }: { entries: StatEntry[] }) {
  return (
    <dl className="stat-summary">
      {entries.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
