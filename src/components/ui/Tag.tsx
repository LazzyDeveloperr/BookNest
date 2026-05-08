import { cn } from "@/lib/utils";
import React from "react";

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function Tag({ className, children, ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-nest-surface text-nest-text-light",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
