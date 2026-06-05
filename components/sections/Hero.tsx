"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ArrowUpRight, Download, Sparkles, Github } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { GradientOrb } from "@/components/ui/GradientOrb"
import { Badge } from "@/components/ui/Badge"
import { cn } from "@/lib/utils"

const headlineWords = ["Crafting", "digital", "experiences", "that", "feel", "alive."]

const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "Framer Motion",
  "Node.js",
  "Figma",
]

const stats = [
  { value: "50+", label: "Projects shipped" },
  { value: "4yr", label: "Building products" },
  { value: "20+", label: "Happy clients" },
]

const easing = [0.16, 1, 0.3, 1] as const

function handleScrollTo(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Hero() {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 20,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="home"
      className="relative min-h-dvh flex items-center pt-32 pb-20 overflow-hidden"
    >
      {/* Decorative orbs */}
      <GradientOrb
        color="primary"
        size="xl"
        speed="slower"
        className="-top-40 -left-40 opacity-50"
      />
      <GradientOrb
        color="accent"
        size="lg"
        speed="slow"
        className="top-1/3 -right-32 opacity-40"
      />
      <GradientOrb
        color="secondary"
        size="md"
        speed="slower"
        className="bottom-0 left-1/3 opacity-30"
      />

      {/* Grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-[0.04] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg pointer-events-none"
      />

      <Container size="xl" className="relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: text */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easing }}
            >
              <Badge variant="outline" className="gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available for new projects
              </Badge>
            </motion.div>

            {/* Headline */}
            <h1 className="text-display-xl font-display font-semibold tracking-tight leading-[1.02] text-balance">
              {headlineWords.map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.08, ease: easing }}
                  className={cn(
                    "inline-block mr-[0.25em]",
                    word === "alive." && "gradient-text",
                  )}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: easing }}
              className="text-base md:text-lg text-text-muted leading-relaxed max-w-xl text-pretty"
            >
              I&apos;m{" "}
              <span className="text-text font-medium">Abid</span>, a product
              designer and full-stack developer building polished, performant
              interfaces with motion, depth, and purpose.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: easing }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <Button
                size="lg"
                variant="primary"
                onClick={() => handleScrollTo("#projects")}
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                View projects
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => handleScrollTo("#contact")}
                leftIcon={<Sparkles className="h-4 w-4" />}
              >
                Let&apos;s collaborate
              </Button>
              <a
                href="/cv.pdf"
                download
                className="inline-flex h-13 items-center gap-2 px-4 rounded-full text-sm font-medium text-text-muted hover:text-text transition-colors group"
              >
                <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                Download CV
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease: easing }}
              className="flex items-center gap-8 pt-6 border-t border-border/60 mt-2"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-display font-semibold text-text">
                    {stat.value}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-[0.15em] text-text-muted mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: 3D portrait card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: easing }}
              className="relative"
              style={{ perspective: 1200 }}
            >
              {/* Floating accent badge */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9, ease: easing }}
                className="absolute -left-6 top-8 z-20 hidden md:block"
              >
                <div className="flex items-center gap-2 rounded-full border border-border bg-surface/80 backdrop-blur-xl px-3 py-2 shadow-glow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  <span className="text-xs font-mono text-text">Designing</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0, ease: easing }}
                className="absolute -right-4 bottom-12 z-20 hidden md:block"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-border bg-surface/80 backdrop-blur-xl px-3 py-2 shadow-glow-sm">
                  <Github className="h-3.5 w-3.5 text-text-muted" />
                  <span className="text-xs font-mono text-text">@Abid3R</span>
                </div>
              </motion.div>

              {/* Card */}
              <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative aspect-[4/5] w-[280px] sm:w-[340px] md:w-[400px] rounded-[2rem] border border-border bg-surface/60 backdrop-blur-xl shadow-glow overflow-hidden"
              >
                {/* Gradient inner glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-grid opacity-[0.08]"
                />

                {/* Portrait */}
                <div
                  className="relative h-full w-full"
                  style={{ transform: "translateZ(40px)" }}
                >
                  <Image
                    src="/portrait.jpg"
                    alt="Portrait of Abid"
                    fill
                    priority
                    sizes="(min-width: 768px) 400px, (min-width: 640px) 340px, 280px"
                    className="object-cover"
                  />
                  {/* Color grade + vignette so the portrait sits in the dark UI */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/25 mix-blend-overlay"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/10 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[2rem]"
                  />
                </div>

                {/* Bottom info bar */}
                <div
                  style={{ transform: "translateZ(40px)" }}
                  className="absolute bottom-4 left-4 right-4 rounded-2xl border border-border bg-bg/70 backdrop-blur-xl p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-sm font-display font-semibold text-text">
                        Abid R.
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-text-muted mt-0.5">
                        Designer · Developer
                      </span>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 border border-primary/30">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div
                  aria-hidden="true"
                  className="absolute top-3 right-3 h-2 w-2 rounded-full bg-primary animate-pulse"
                />
              </motion.div>

              {/* Reflection glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-x-8 -bottom-12 h-24 bg-gradient-to-t from-primary/20 to-transparent blur-2xl rounded-full"
              />
            </motion.div>
          </div>
        </div>

        {/* Tech marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease: easing }}
          className="mt-20 md:mt-24 pt-8 border-t border-border/40"
        >
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-muted mb-5 text-center">
            Tools & Technologies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="text-sm md:text-base font-display text-text-muted hover:text-text transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-muted">
          Scroll
        </span>
        <div className="relative h-10 w-6 rounded-full border border-border flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-primary"
          />
        </div>
      </motion.div>
    </section>
  )
}
