interface StatCardProps {
  value: string;
  label: string;
}

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="art-deco-card p-4 text-center">
      <div className="stat-number">{value}</div>
      <div className="text-xs text-[var(--text-primary)] tracking-wider mt-1">{label}</div>
    </div>
  );
}
