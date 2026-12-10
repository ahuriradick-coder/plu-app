import { forwardRef } from "react";

export const Card = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", children, ...rest }, ref) => (
    <div
      ref={ref}
      className={`bg-surface border border-border rounded-card shadow-sm transition-all duration-200 ease-out hover:shadow-lg hover:border-accent/40 hover:-translate-y-0.5 ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
);
Card.displayName = "Card";

export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", children, ...rest }, ref) => (
    <div ref={ref} className={`px-6 pt-6 pb-4 border-b border-border ${className}`} {...rest}>
      {children}
    </div>
  )
);
CardHeader.displayName = "CardHeader";

export const CardBody = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", children, ...rest }, ref) => (
    <div ref={ref} className={`px-6 py-5 ${className}`} {...rest}>
      {children}
    </div>
  )
);
CardBody.displayName = "CardBody";

export const CardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", children, ...rest }, ref) => (
    <div ref={ref} className={`px-6 py-4 border-t border-border ${className}`} {...rest}>
      {children}
    </div>
  )
);
CardFooter.displayName = "CardFooter";
