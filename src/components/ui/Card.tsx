import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: string;
  noHover?: boolean;
}

export function Card({ children, className, padding = "p-6", noHover }: CardProps) {
  return (
    <div className={cn("art-deco-card", !noHover && "", padding, className)}>
      {children}
    </div>
  );
}

export function HeroCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("hero-deco", className)}>
      {children}
    </div>
  );
}

export function DecoFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("deco-frame", className)}>
      {children}
    </div>
  );
}
