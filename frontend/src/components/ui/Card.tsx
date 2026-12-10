import { forwardRef } from "react";

export const Card = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", children, ...rest }, ref) => (
    <div
      ref={ref}
      className={`bg-surface border border-border rounded-card shadow-sm transition-all duration-200 hover:shadow-md hover:border-accent/30 ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
);
Card.displayName = "Card";

export const CardBody = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", children, ...rest }, ref) => (
    <div ref={ref} className={`px-6 py-5 ${className}`} {...rest}>{children}</div>
  )
);
CardBody.displayName = "CardBody";
