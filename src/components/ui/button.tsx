import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#141416] text-white hover:bg-[#2A2A30] shadow-[0_8px_20px_-8px_rgba(20,20,22,0.35)]",
        accent:
          "bg-gradient-to-r from-[#FF6035] to-[#E04218] text-white hover:from-[#F04E23] hover:to-[#C93711] shadow-[0_10px_24px_-8px_rgba(240,78,35,0.45)]",
        glass:
          "bg-white text-[#141416] border border-[#E4E4E0] hover:border-[#141416]/35 hover:bg-[#F8F8F6] shadow-xs",
        outline:
          "border border-[#141416]/20 bg-transparent text-[#141416] hover:bg-white",
        ghost: "text-[#141416] hover:bg-[#141416]/5 hover:text-[#141416]",
      },
      size: {
        default: "min-h-[44px] sm:min-h-0 sm:h-10 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-11 px-7 text-sm font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
