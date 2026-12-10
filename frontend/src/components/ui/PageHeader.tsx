export function PageHeader({
  icon,
  title,
  description,
  actions,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8 animate-fade-in">
      <div className="flex items-start gap-3 min-w-0">
        {icon && (
          <div className="p-2.5 rounded-control bg-accent/10 text-accent ring-1 ring-accent/20 shrink-0">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight">{title}</h1>
          {description && <p className="text-muted mt-1 text-[15px]">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
