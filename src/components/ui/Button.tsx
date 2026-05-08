import { cn } from "@/lib/utils";
import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nest-sage disabled:pointer-events-none disabled:opacity-50",
        {
          "bg-nest-sage text-white hover:bg-nest-green hover:text-white": variant === "primary",
          "bg-white border border-nest-surface text-nest-text hover:bg-nest-bg": variant === "secondary",
          "hover:bg-nest-surface text-nest-text": variant === "ghost",
          "h-8 px-3 text-sm": size === "sm",
          "h-10 px-4 py-2": size === "md",
          "h-12 px-6 py-3 text-lg": size === "lg",
        },
        className
      )}
      {...props}
    />
  );
}
