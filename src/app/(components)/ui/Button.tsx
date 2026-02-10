import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/app/(lib)/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-none font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zen-teal disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-charcoal text-white hover:bg-concrete": variant === "primary",
            "bg-zen-teal text-charcoal hover:bg-zen-teal/80": variant === "secondary",
            "border border-charcoal bg-transparent hover:bg-charcoal hover:text-white": variant === "outline",
            "hover:bg-charcoal/10": variant === "ghost",
            "h-9 px-4 text-sm": size === "sm",
            "h-11 px-8 text-base": size === "md",
            "h-14 px-10 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
