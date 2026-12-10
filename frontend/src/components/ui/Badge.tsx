type Tone = "neutral" | "success" | "warning" | "error" | "info" | "accent";

const tones: Record<Tone, string> = {
  neutral: "bg-surface-alt text-muted",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  error:   "bg-error/10 text-error",
  info:    "bg-info/10 text-info",
  accent:  "bg-accent/10 text-accent",
};

export function Badge({ tone = "neutral", className = "", children }: { tone?: Tone; className?: string; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
