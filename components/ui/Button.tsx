import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-primary text-bg-base font-semibold hover:opacity-90 active:opacity-80",
  outline:
    "border border-brand-primary text-brand-primary bg-transparent hover:bg-brand-primary/10 active:bg-brand-primary/20",
  ghost:
    "text-text-secondary bg-transparent hover:text-text-primary hover:bg-bg-raised active:bg-bg-overlay",
  danger:
    "bg-status-danger/10 text-status-danger border border-status-danger/30 hover:bg-status-danger/20",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-xs rounded-pill",
  md: "h-9 px-5 text-sm rounded-pill",
  lg: "h-10 px-6 text-base rounded-pill",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={[
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 cursor-pointer select-none",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          variantClasses[variant],
          sizeClasses[size],
          className,
        ].join(" ")}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };
