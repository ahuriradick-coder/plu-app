import { forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size    = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-control " +
  "transition-all duration-200 ease-out " +
  "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-bg " +
  "active:scale-[0.97] hover:scale-[1.02]";

const variants: Record<Variant, string> = {
  primary:   "bg-accent text-[var(--plu-accent-contrast)] hover:bg-accent-hover shadow-sm hover:shadow-md",
  secondary: "bg-surface text-text border border-border hover:bg-surface-alt hover:border-accent/40",
  ghost:     "text-text hover:bg-surface-alt",
  danger:    "bg-error text-white hover:opacity-90 shadow-sm hover:shadow-md",
};

const sizes: Record<Size, string> = {
  sm: "h-9  px-3 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-base",
};

export const Button = forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: Size;
    loading?: boolean;
  }
>(({ variant = "primary", size = "md", loading, className = "", children, disabled, ...rest }, ref) => (
  <button
    ref={ref}
    disabled={disabled || loading}
    className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    {...rest}
  >
    {loading && (
      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full spinner" aria-hidden />
    )}
    {children}
  </button>
));
Button.displayName = "Button";
