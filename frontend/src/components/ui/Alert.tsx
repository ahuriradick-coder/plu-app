type Tone = "info" | "success" | "warning" | "error";

const tones: Record<Tone, string> = {
  info:    "bg-info/10 border-info/30 text-info",
  success: "bg-success/10 border-success/30 text-success",
  warning: "bg-warning/10 border-warning/30 text-warning",
  error:   "bg-error/10 border-error/30 text-error",
};

export function Alert({ tone = "info", title, children }: { tone?: Tone; title?: string; children: React.ReactNode }) {
  return (
    <div role="alert" className={`rounded-card border p-4 ${tones[tone]}`}>
      {title && <div className="font-bold mb-1">{title}</div>}
      <div className="text-sm">{children}</div>
    </div>
  );
}
