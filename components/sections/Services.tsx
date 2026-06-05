"use client"

import { motion } from "framer-motion"
import {
  Palette,
  Code2,
  Rocket,
  Sparkles,
  ArrowUpRight,
  Check,
  Briefcase,
  Building2,
  Layers,
} from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Badge } from "@/components/ui/Badge"
import { GradientOrb } from "@/components/ui/GradientOrb"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Palette,
    title: "Product Design",
    tagline: "Interfaces with taste & intent.",
    color: "from-primary to-primary-2",
    bullets: [
      "Design systems & component libraries",
      "Landing pages & marketing sites",
      "Mobile-first interaction design",
      "Prototyping & motion specs",
    ],
  },
  {
    icon: Code2,
    title: "Frontend Engineering",
    tagline: "Type-safe, performant, animated.",
    color: "from-accent to-primary",
    bullets: [
      "Next.js / React / TypeScript",
      "Framer Motion micro-interactions",
      "Performance & Core Web Vitals",
      "Accessibility as a baseline",
    ],
  },
  {
    icon: Rocket,
    title: "Launch Partner",
    tagline: "From idea → shipped product.",
    color: "from-primary-2 to-accent",
    bullets: [
      "MVP scoping & rapid prototyping",
      "Brand → product translation",
      "Iterative shipping cadence",
      "Vercel / cloud deployment",
    ],
  },
]

const experience = [
  {
    icon: Building2,
    role: "Freelance Designer & Engineer",
    org: "Independent",
    period: "2023 — Present",
    description:
      "Partnering with startups and agencies to ship marketing sites, dashboards and product MVPs.",
  },
  {
    icon: Briefcase,
    role: "Frontend Engineer",
    org: "Various studios",
    period: "2021 — 2023",
    description:
      "Built production interfaces in React & Next.js — focused on motion, performance and design fidelity.",
  },
  {
    icon: Layers,
    role: "Designer (Self-taught)",
    org: "Personal projects",
    period: "2019 — 2021",
    description:
      "Built a foundation in visual design, type, color and interaction by shipping personal work.",
  },
]

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export function Services() {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="Services & experience"
    >
      {/* Decorative orbs */}
      <GradientOrb
        color="accent"
        size="xl"
        speed="slower"
        className="-right-48 top-10 opacity-25"
      />
      <GradientOrb
        color="secondary"
        size="lg"
        speed="slow"
        className="-left-32 bottom-20 opacity-30"
      />

      {/* Grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(120,119,198,0.08),transparent_60%)]"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="Services"
          title="What I can help you ship."
          subtitle="From concept to launch — design, engineering, and the motion in between. Pick a lane, or bring me in end-to-end."
        />

        {/* Services grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-20 grid gap-6 md:grid-cols-3"
        >
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 24,
                }}
                className="group relative rounded-3xl border border-border bg-surface/40 backdrop-blur-sm p-6 md:p-7 overflow-hidden"
              >
                {/* Hover aura */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-500 bg-gradient-to-br",
                    service.color,
                  )}
                />

                {/* Top row */}
                <div className="relative flex items-start justify-between">
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-glow-sm",
                      service.color,
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted/60">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title */}
                <div className="relative mt-6 space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-text">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text-muted">{service.tagline}</p>
                </div>

                {/* Bullets */}
                <ul className="relative mt-6 space-y-2.5">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-text-muted"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Footer arrow */}
                <div className="relative mt-7 flex items-center justify-between border-t border-border/60 pt-4">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-muted">
                    Available
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg/60 text-text-muted transition-colors group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.article>
            )
          })}
        </motion.div>

        {/* Experience timeline */}
        <div className="mt-24 md:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <Badge variant="accent">
              <Sparkles className="h-3 w-3" /> Experience
            </Badge>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-text">
              A short timeline.
            </h3>
            <p className="max-w-xl text-sm md:text-base text-text-muted">
              Five-plus years of designing, coding, breaking things and rebuilding
              them better.
            </p>
          </motion.div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="relative mt-12 mx-auto max-w-3xl"
          >
            {/* Vertical line */}
            <div
              aria-hidden="true"
              className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent md:-translate-x-1/2"
            />

            {experience.map((item, i) => {
              const Icon = item.icon
              const onRight = i % 2 === 1
              return (
                <motion.li
                  key={item.role}
                  variants={fadeUp}
                  className={cn(
                    "relative grid md:grid-cols-2 gap-x-8 gap-y-2 pb-10 last:pb-0",
                  )}
                >
                  {/* Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[14px] md:left-1/2 top-1 z-10 flex h-3 w-3 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-glow-sm md:-translate-x-1/2"
                  >
                    <span className="absolute inset-0 rounded-full bg-primary/40 blur-md" />
                  </span>

                  {/* Card */}
                  <div
                    className={cn(
                      "ml-10 md:ml-0 rounded-2xl border border-border bg-surface/40 backdrop-blur-sm p-5 transition-colors hover:border-primary/30 hover:bg-surface/70",
                      onRight ? "md:col-start-2" : "md:col-start-1",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-text-muted">
                          {item.period}
                        </span>
                        <h4 className="font-display font-semibold text-text leading-tight">
                          {item.role}
                        </h4>
                      </div>
                    </div>
                    <p className="mt-2 text-xs font-mono tracking-tight text-primary/80">
                      {item.org}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </Container>
    </section>
  )
}
