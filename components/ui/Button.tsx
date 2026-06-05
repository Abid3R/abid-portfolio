"use client"

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

type Variant = "primary" | "secondary" | "ghost" | "outline"
type Size = "sm" | "md" | "lg"

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: Variant
  size?: Size
  children?: ReactNode
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-br from-primary to-primary-2 text-white shadow-glow-sm hover:shadow-glow hover:brightness-110",
  secondary:
    "bg-surface text-text border border-border hover:bg-surface-2 hover:border-primary/40",
  ghost:
    "bg-transparent text-text-muted hover:text-text hover:bg-surface/50",
  outline:
    "bg-transparent text-text border border-border hover:border-primary/60 hover:text-primary",
}

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-6 text-sm gap-2",
  lg: "h-13 px-8 text-base gap-2.5 py-3.5",
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", className, children, leftIcon, rightIcon, ...props },
    ref,
  ) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full font-medium tracking-tight",
          "transition-[background-color,border-color,color,box-shadow,filter] duration-200 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
          "disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {leftIcon && <span className="inline-flex">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="inline-flex">{rightIcon}</span>}
      </motion.button>
    )
  },
)

Button.displayName = "Button"
