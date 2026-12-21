import type { ReactNode } from 'react';

const TONE: Record<string, string> = {
  Present: 'green', Ready: 'green', OK: 'green', Done: 'green', Approved: 'green',
  Late: 'amber', Pending: 'amber', 'Pre-joining': 'amber', Check: 'amber',
  Flagged: 'red', Declined: 'red', Absent: 'red', Blocked: 'red', Fix: 'red',
  Viewed: 'blue', Leave: 'grey', Expired: 'grey',
};

export function Badge({ children }: { children: string }) {
  return <span className={`badge badge-${TONE[children] ?? 'blue'}`}>{children}</span>;
}

export function Card({ title, children, action }: { title?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="card">
      {(title || action) && (
        <div className="card-head">
          {title && <h3>⭐ {title}</h3>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
