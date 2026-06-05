import { cn } from "@/lib/utils"

interface GradientOrbProps {
  className?: string
  color?: "primary" | "accent" | "secondary"
  size?: "sm" | "md" | "lg" | "xl"
  speed?: "slow" | "slower"
}

const colors = {
  primary: "from-primary/40 to-primary-2/20",
  accent: "from-accent/40 to-primary/20",
  secondary: "from-primary-2/40 to-accent/20",
}

const sizes = {
  sm: "w-48 h-48",
  md: "w-72 h-72",
  lg: "w-[28rem] h-[28rem]",
  xl: "w-[40rem] h-[40rem]",
}

const speeds = {
  slow: "animate-float-slow",
  slower: "animate-float-slower",
}

export function GradientOrb({
  className,
  color = "primary",
  size = "lg",
  speed = "slow",
}: GradientOrbProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute rounded-full bg-gradient-to-br blur-3xl opacity-60 mix-blend-screen",
        colors[color],
        sizes[size],
        speeds[speed],
        className,
      )}
    />
  )
}
