"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowUpRight,
  Github,
  Sparkles,
  Globe,
  CloudSun,
  MessageCircle,
  ShieldAlert,
  Gauge,
  Server,
  Music,
  Trophy,
  Sprout,
} from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Badge } from "@/components/ui/Badge"
import { GradientOrb } from "@/components/ui/GradientOrb"
import { cn } from "@/lib/utils"

type Category = "All" | "Web" | "Design" | "Product"

interface Project {
  title: string
  blurb: string
  category: Exclude<Category, "All">
  year: string
  stack: string[]
  accent: string
  icon: typeof Globe
  /** HD cover image (Unsplash CDN) shown behind the brand-tint overlay */
  image: string
  liveUrl?: string
  repoUrl?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    title: "F1 Frontend",
    blurb:
      "A Formula 1 dashboard front-end — live race data, driver standings and a fast, type-safe Next.js stack tied to a custom backend API.",
    category: "Web",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind", "REST API"],
    accent: "from-primary to-primary-2",
    icon: Gauge,
    image: "/f1-frontend-cover.jpeg",
    liveUrl: "https://f1-frontend-topaz.vercel.app",
    repoUrl: "https://github.com/Abid3R/f1-frontend",
    featured: true,
  },
  {
    title: "Aeroweather",
    blurb:
      "A minimalist weather companion with location-aware forecasts, smooth UI transitions and a snappy deploy on Vercel.",
    category: "Web",
    year: "2026",
    stack: ["JavaScript", "Weather API", "Vercel"],
    accent: "from-accent to-primary",
    icon: CloudSun,
    image:
      "https://images.unsplash.com/photo-1561553873-e8491a564fd0?auto=format&fit=crop&w=1600&q=80",
    liveUrl: "https://aeroweather-phi.vercel.app",
    repoUrl: "https://github.com/Abid3R/aeroweather",
    featured: true,
  },
  {
    title: "Nebula Chat",
    blurb:
      "An MIT-licensed real-time chat experience with a clean, focused UI — a study in keeping conversation front and center.",
    category: "Product",
    year: "2026",
    stack: ["HTML", "CSS", "JavaScript", "MIT"],
    accent: "from-primary-2 to-accent",
    icon: MessageCircle,
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80",
    repoUrl: "https://github.com/Abid3R/nebula-chat",
  },
  {
    title: "Quishing Detection",
    blurb:
      "Python tooling that flags malicious QR codes — decoding payloads, scoring risk signals and surfacing phishing attempts early.",
    category: "Product",
    year: "2026",
    stack: ["Python", "OpenCV", "ML"],
    accent: "from-primary to-accent",
    icon: ShieldAlert,
    image:
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1600&q=80",
    repoUrl: "https://github.com/Abid3R/quishing-detection",
  },
  {
    title: "F1 Backend",
    blurb:
      "The API layer powering the F1 dashboard — race telemetry, standings and driver data exposed through clean endpoints.",
    category: "Product",
    year: "2026",
    stack: ["Node.js", "REST", "TypeScript"],
    accent: "from-accent to-primary-2",
    icon: Server,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80",
    repoUrl: "https://github.com/Abid3R/f1-backend",
  },
  {
    title: "Discord Voice Music Bot",
    blurb:
      "A JavaScript-based Discord bot that joins voice channels and streams music on demand — built for low-latency playback in busy servers.",
    category: "Product",
    year: "2026",
    stack: ["JavaScript", "Discord.js", "Node.js"],
    accent: "from-primary-2 to-primary",
    icon: Music,
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=80",
    repoUrl: "https://github.com/Abid3R/discord-voice-musicbot-Zotang-",
  },
  {
    title: "NBA Playoff Dashboard",
    blurb:
      "An interactive Streamlit dashboard for the NBA playoffs — series tracking, team stats and game-by-game breakdowns rendered with clean, data-dense visuals.",
    category: "Web",
    year: "2026",
    stack: ["Python", "Streamlit", "Pandas", "Plotly"],
    accent: "from-accent to-primary",
    icon: Trophy,
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1600&q=80",
    liveUrl:
      "https://nba-playoff-dashboard-weml7ytm588fa6xml9dr52.streamlit.app/",
    repoUrl: "https://github.com/Abid3R/nba-playoff-dashboard",
  },
  {
    title: "Crop Recommendation (ML)",
    blurb:
      "A machine-learning app that recommends the best crop based on soil and climate inputs — trained on agronomic data and shipped as a friendly Streamlit interface.",
    category: "Product",
    year: "2026",
    stack: ["Python", "scikit-learn", "Streamlit", "ML"],
    accent: "from-primary to-accent",
    icon: Sprout,
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80",
    liveUrl:
      "https://crop-recommendation-pw7te9fkfpcd7cjbqdodsk.streamlit.app/",
    repoUrl: "https://github.com/Abid3R/crop-recommendation",
  },
]

const categories: Category[] = ["All", "Web", "Design", "Product"]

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

export function Projects() {
  const [filter, setFilter] = useState<Category>("All")

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter)

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="Selected projects"
    >
      {/* Decorative orbs */}
      <GradientOrb
        color="accent"
        size="xl"
        speed="slow"
        className="-right-40 top-10 opacity-25"
      />
      <GradientOrb
        color="primary"
        size="lg"
        speed="slower"
        className="-left-32 bottom-20 opacity-25"
      />

      {/* Grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(120,119,198,0.08),transparent_60%)]"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects that move, respond and earn their place."
          subtitle="A handful of recent things I've shipped — products, websites and design systems built with care."
        />

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((c) => {
            const isActive = filter === c
            return (
              <button
                key={c}
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(c)}
                className={cn(
                  "relative px-4 py-2 rounded-full text-sm font-medium transition-colors",
                  "border border-border/60 backdrop-blur-sm",
                  isActive
                    ? "text-text"
                    : "text-text-muted hover:text-text bg-surface/30",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-surface/80 border border-primary/30 shadow-glow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            )
          })}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const Icon = project.icon
              const span = project.featured
                ? "lg:col-span-3"
                : "lg:col-span-2"
              return (
                <motion.article
                  key={project.title}
                  layout
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 24,
                  }}
                  className={cn(
                    "group relative rounded-3xl border border-border bg-surface/40 backdrop-blur-sm overflow-hidden",
                    span,
                  )}
                >
                  {/* Outer glow on hover */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10 bg-gradient-to-br",
                      project.accent,
                    )}
                  />

                  {/* Visual / preview area */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* HD cover image */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    {/* Brand-tinted gradient overlay (multiply keeps the photo readable) */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 bg-gradient-to-br opacity-60 mix-blend-multiply",
                        project.accent,
                      )}
                    />

                    {/* Subtle highlight to keep top-left lifted */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.22),transparent_55%)]"
                    />

                    {/* Bottom darkening for meta + icon legibility */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                    />

                    {/* Grid lines */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:48px_48px]"
                    />

                    {/* Floating icon card */}
                    <motion.div
                      initial={{ rotate: -4 }}
                      whileHover={{ rotate: 0, scale: 1.04 }}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="relative">
                        <div className="absolute -inset-6 rounded-3xl bg-white/10 blur-2xl" />
                        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 shadow-2xl">
                          <Icon className="h-7 w-7 text-white" strokeWidth={1.5} />
                        </div>
                      </div>
                    </motion.div>

                    {/* Top meta */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] bg-black/40 text-white/95 backdrop-blur-md border border-white/15">
                        {project.category}
                      </span>
                      <span className="text-[10px] font-mono text-white/80">
                        {project.year}
                      </span>
                    </div>

                    {/* Index */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-4 text-[10px] font-mono text-white/60"
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative p-5 md:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-lg md:text-xl font-semibold text-text leading-tight">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${project.title} on GitHub`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg/60 text-text-muted hover:text-text hover:border-primary/40 transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`Visit ${project.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg/60 text-text-muted hover:text-text hover:border-primary/40 transition-colors group/btn"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="mt-2 text-sm text-text-muted leading-relaxed line-clamp-3">
                      {project.blurb}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((s) => (
                        <li
                          key={s}
                          className="text-[11px] font-mono tracking-tight px-2 py-1 rounded-md border border-border bg-bg/60 text-text-muted group-hover:text-text transition-colors"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* See more strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border bg-surface/40 backdrop-blur-sm p-5 md:p-6"
        >
          <div className="flex items-center gap-3">
            <Badge variant="primary">
              <Sparkles className="h-3 w-3" /> More on the way
            </Badge>
            <p className="text-sm text-text-muted">
              Case studies and open-source experiments live on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/Abid3R"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-text border border-border bg-bg/60 hover:bg-surface hover:border-primary/40 transition-colors"
          >
            <Github className="h-4 w-4" />
            See all on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </Container>
    </section>
  )
}
