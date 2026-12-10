type Tone = "neutral" | "success" | "warning" | "error" | "info" | "accent";

const tones: Record<Tone, string> = {
  neutral: "bg-surface-alt text-muted border border-border",
  success: "bg-success/10 text-success border border-success/20",
  warning: "bg-warning/10 text-warning border border-warning/20",
  error:   "bg-error/10 text-error border border-error/20",
  info:    "bg-info/10 text-info border border-info/20",
  accent:  "bg-brand-yellow/20 text-text border border-brand-yellow/40 font-bold",
};

export function Badge({ tone = "neutral", className = "", children }: { tone?: Tone; className?: string; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
