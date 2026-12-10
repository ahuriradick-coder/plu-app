import { forwardRef } from "react";

export const Card = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", children, ...rest }, ref) => (
    <div
      ref={ref}
      className={`bg-surface border border-border rounded-2xl shadow-sm transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:-translate-y-1 ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
);
Card.displayName = "Card";

export const CardBody = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", children, ...rest }, ref) => (
    <div ref={ref} className={`px-6 py-6 sm:px-8 sm:py-8 ${className}`} {...rest}>
      {children}
    </div>
  )
);
CardBody.displayName = "CardBody";

export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", children, ...rest }, ref) => (
    <div ref={ref} className={`px-6 pt-6 pb-4 sm:px-8 sm:pt-8 border-b border-[#F0EBE0] dark:border-[#2A2721] ${className}`} {...rest}>
      {children}
    </div>
  )
);
CardHeader.displayName = "CardHeader";
