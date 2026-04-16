interface StatCardProps {
  value: string;
  label: string;
  sublabel?: string;
  variant?: 'default' | 'danger' | 'success';
}

export function StatCard({ value, label, sublabel, variant = 'default' }: StatCardProps) {
  const borderColor = variant === 'danger' ? 'border-danger' : variant === 'success' ? 'border-success' : 'border-primary';
  const bgColor = variant === 'danger' ? 'bg-danger/5' : variant === 'success' ? 'bg-success/5' : 'bg-primary/5';

  return (
    <div className={`p-5 rounded-xl border-l-4 ${borderColor} ${bgColor}`}>
      <div className="font-mono text-3xl font-medium mb-1">{value}</div>
      <div className="font-medium text-text">{label}</div>
      {sublabel && <div className="text-sm text-text-light mt-1">{sublabel}</div>}
    </div>
  );
}

interface StatCardRowProps {
  cards: { value: string; label: string; sublabel?: string }[];
}

export function StatCardRow({ cards }: StatCardRowProps) {
  if (cards.length === 1) {
    return <StatCard {...cards[0]} />;
  }

  return (
    <div className={`grid gap-4 ${cards.length === 2 ? 'grid-cols-1 md:grid-cols-2' : cards.length === 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
      {cards.map((card, i) => (
        <StatCard key={i} {...card} />
      ))}
    </div>
  );
}
