import { Sparkles } from "lucide-react";

export function PageHeader({
  icon, title, description, actions,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-10 animate-page-in">
      <div className="relative overflow-hidden rounded-2xl mb-6">
        <div className="absolute inset-0 shimmer-bg" style={{ background: "var(--plu-grad-hero)", backgroundSize: "300% 300%" }} />
        <div className="relative px-6 sm:px-10 py-8 sm:py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-white">
          <div className="flex items-start gap-4">
            {icon && (
              <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm shrink-0 shadow-lg">
                {icon}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-white/90" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-white/90">PLU Command</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight drop-shadow-sm mb-1">{title}</h1>
              {description && <p className="text-white/90 text-[15px] max-w-xl leading-relaxed">{description}</p>}
              <p className="text-white/70 text-[10px] font-bold tracking-[0.2em] uppercase mt-2">
                One God · One People · One Army
              </p>
            </div>
          </div>
          {actions && (
            <div className="flex flex-wrap gap-3 shrink-0">
              {actions}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

