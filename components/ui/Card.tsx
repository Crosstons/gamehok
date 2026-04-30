import { HTMLAttributes } from "react";

type CardVariant = "default" | "raised" | "outlined";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  noPadding?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  default: "bg-bg-base border border-border-subtle",
  raised: "bg-bg-raised border border-border-subtle",
  outlined: "bg-transparent border border-border-deep",
};

function Card({ variant = "default", noPadding = false, className = "", children, ...props }: CardProps) {
  return (
    <div
      className={[
        "rounded-md",
        variantClasses[variant],
        noPadding ? "" : "p-4",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

function CardHeader({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["flex items-center justify-between gap-3 mb-3", className].join(" ")} {...props}>
      {children}
    </div>
  );
}

function CardBody({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

function CardFooter({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["flex items-center gap-3 mt-3 pt-3 border-t border-border-subtle", className].join(" ")} {...props}>
      {children}
    </div>
  );
}

export { Card, CardHeader, CardBody, CardFooter };
export type { CardProps, CardVariant };
