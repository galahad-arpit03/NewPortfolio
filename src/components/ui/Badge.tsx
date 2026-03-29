import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("deco-badge", className)}>
      {children}
    </span>
  );
}

export function Pill({
  children,
  className,
  active,
}: {
  children: ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "deco-pill",
        active && "!bg-[var(--border-primary)] !text-[var(--bg-card)] !border-[var(--border-primary)]",
        className
      )}
    >
      {children}
    </span>
  );
}
