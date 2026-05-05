"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
};

export function CtaButton({ children, className, variant = "default", size = "lg" }: Props) {
  return (
    <a href="#get-started">
      <Button
        size={size}
        variant={variant}
        className={cn(
          "rounded-full px-8 py-6 text-base font-medium transition-all duration-700",
          variant === "default" && "bg-[var(--rose)] text-white hover:bg-[var(--rose-dark)] shadow-[0_8px_30px_-8px_var(--rose)]",
          className
        )}
      >
        {children}
      </Button>
    </a>
  );
}
