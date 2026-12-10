export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-xl bg-gray-200 dark:bg-slate-700 animate-pulse-soft ${className}`}
    />
  );
}