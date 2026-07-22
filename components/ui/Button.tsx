import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "outline" | "ghost" | "white";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[#FBBF24] text-[#0F172A] font-semibold hover:bg-[#F59E0B] active:scale-[0.98] shadow-sm",
  outline:
    "border-2 border-[#0F172A] text-[#0F172A] font-semibold hover:bg-[#0F172A] hover:text-white active:scale-[0.98]",
  ghost:
    "text-[#0F172A] font-medium hover:bg-[#F8FAFC] active:scale-[0.98]",
  white:
    "bg-white text-[#0F172A] font-semibold hover:bg-[#F8FAFC] active:scale-[0.98] shadow-sm",
};

const sizes: Record<ButtonSize, string> = {
  sm: "text-sm px-4 py-2 rounded-lg",
  md: "text-sm px-5 py-3 rounded-lg",
  lg: "text-base px-7 py-3.5 rounded-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FBBF24] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return external ? (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
