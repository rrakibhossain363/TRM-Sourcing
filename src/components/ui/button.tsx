import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:translate-y-[1.5px]",
  {
    variants: {
      variant: {
        default:
          "bg-[#081B33] text-white border border-[#143359] shadow-[0_4px_0_#040E1C,0_10px_22px_-8px_rgba(8,27,51,0.42)] hover:bg-[#0F2A4D] active:shadow-[0_1px_0_#040E1C]",
        accent:
          "bg-gradient-to-b from-[#0A6AD0] to-[#004D9E] text-white border border-[#3B93FF]/40 shadow-[0_4px_0_#00336E,0_12px_26px_-8px_rgba(0,92,185,0.46)] hover:from-[#005CB9] hover:to-[#004088] active:shadow-[0_1px_0_#00336E]",
        glass:
          "bg-white text-[#081B33] border border-[#D4DFEC] shadow-[0_3px_0_#C2D1E3,0_8px_18px_-10px_rgba(8,27,51,0.14)] hover:border-[#005CB9]/40 hover:bg-[#F5F8FC] active:shadow-[0_1px_0_#C2D1E3]",
        outline:
          "border border-[#081B33]/25 bg-transparent text-[#081B33] hover:bg-white shadow-[0_2px_0_rgba(8,27,51,0.08)]",
        ghost: "text-[#081B33] hover:bg-[#081B33]/5 hover:text-[#081B33]",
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
