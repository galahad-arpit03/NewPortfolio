import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DecoIconProps {
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  as?: "div" | "a";
  href?: string;
}

const sizeMap = {
  sm: "w-10 h-10",
  md: "w-12 h-12",
  lg: "w-14 h-14",
  xl: "w-16 h-16",
};

export function DecoIcon({ children, size = "md", className, as: Tag = "div", ...rest }: DecoIconProps & Record<string, unknown>) {
  return (
    <Tag className={cn("deco-icon", sizeMap[size], className)} {...rest}>
      {children}
    </Tag>
  );
}
