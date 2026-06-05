import type { HTMLAttributes, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  size?: "sm" | "md" | "lg" | "xl"
}

const sizes = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
}

export function Container({ className, children, size = "lg", ...props }: ContainerProps) {
  return (
    <div
      className={cn("w-full mx-auto px-6 md:px-8", sizes[size], className)}
      {...props}
    >
      {children}
    </div>
  )
}
