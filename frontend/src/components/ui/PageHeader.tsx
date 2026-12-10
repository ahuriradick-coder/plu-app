export function PageHeader({ icon, title, description, actions }: { icon?: React.ReactNode; title: string; description?: string; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 mb-8 animate-page-in">
      <div className="flex items-start gap-3">
        {icon && <div className="p-2.5 rounded-control bg-accent/10 text-accent shrink-0">{icon}</div>}
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text tracking-tight break-words">{title}</h1>
          {description && <p className="text-muted mt-1 text-[15px]">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
