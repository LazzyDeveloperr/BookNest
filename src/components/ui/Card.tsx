import { cn } from "@/lib/utils";
import React from "react";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("bg-paper rounded-2xl shadow-sm border border-nest-bg/50 overflow-hidden", className)}
      {...props}
    />
  );
}

export function CardPadding({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6", className)} {...props} />;
}
