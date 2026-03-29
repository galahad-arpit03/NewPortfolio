"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  href?: string;
}

export function Button({
  children,
  variant = "primary",
  className,
  onClick,
  type = "button",
  disabled,
  href,
}: ButtonProps) {
  const base = variant === "outline" ? "deco-button-outline" : "deco-button";
  const classes = cn(base, className, disabled ? "opacity-50 cursor-not-allowed" : "");

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}

