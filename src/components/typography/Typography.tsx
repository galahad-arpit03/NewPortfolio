import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  level?: 1 | 2 | 3 | 4;
  children: ReactNode;
  className?: string;
  gold?: boolean;
}

export function Heading({ level = 2, children, className, gold }: HeadingProps) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  return (
    <Tag className={cn(gold && "gold-gradient", className)}>
      {children}
    </Tag>
  );
}

export function GoldGradientText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("gold-gradient", className)}>{children}</span>
  );
}

export function Paragraph({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-[var(--text-primary)] leading-relaxed", className)}>
      {children}
    </p>
  );
}

export function SignatureLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("signature-line", className)}>{children}</div>
  );
}

export function Ornament({ children = "◈ ✦ ◈ ✦ ◈", className }: { children?: ReactNode; className?: string }) {
  return (
    <div className={cn("ornament", className)}>{children}</div>
  );
}
