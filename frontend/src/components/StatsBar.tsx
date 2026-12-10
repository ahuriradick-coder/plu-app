import { useStats } from "../hooks/useStats";
import { Skeleton } from "./Skeleton";

export function StatsBar({ compact = false }: { compact?: boolean }) {
  const { stats, loading } = useStats();

  if (loading) {
    return (
      <div className="grid grid-cols-3 gap-3">
        <Skeleton className="h-20" /><Skeleton className="h-20" /><Skeleton className="h-20" />
      </div>
    );
  }

  const items = [
    { label: "Members", value: stats?.members ?? 0, color: "text-brand-600" },
    { label: "Districts", value: stats?.districts ?? 0, color: "text-emerald-600" },
    { label: "Reports", value: stats?.cases ?? 0, color: "text-amber-600" },
  ];

  if (compact) {
    return (
      <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
        {items.map(i => (
          <span key={i.label}>{i.label}: <b className={i.color}>{i.value}</b></span>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-3 animate-fade-in">
      {items.map(i => (
        <div key={i.label} className="card text-center py-4">
          <div className={`text-2xl font-bold ${i.color}`}>{i.value}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{i.label}</div>
        </div>
      ))}
    </div>
  );
}