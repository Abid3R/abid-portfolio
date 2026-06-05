import type { HTMLAttributes, ReactNode } from "react"
import { cn } from "@/lib/utils"

type Variant = "default" | "outline" | "primary" | "accent"

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant
  children?: ReactNode
}

const variants: Record<Variant, string> = {
  default: "bg-surface border border-border text-text-muted",
  outline: "bg-transparent border border-border text-text-muted",
  primary: "bg-primary/10 border border-primary/30 text-primary",
  accent: "bg-accent/10 border border-accent/30 text-accent",
}

export function Badge({ variant = "default", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium font-mono tracking-tight transition-colors",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
