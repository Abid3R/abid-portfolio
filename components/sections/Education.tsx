"use client"

import { motion } from "framer-motion"
import {
  GraduationCap,
  Award,
  BookOpen,
  Trophy,
  Sparkles,
  MapPin,
  CalendarDays,
  Brain,
  Code2,
  Palette,
} from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Badge } from "@/components/ui/Badge"
import { GradientOrb } from "@/components/ui/GradientOrb"
import { cn } from "@/lib/utils"

type EducationEntry = {
  degree: string
  institution: string
  short: string
  period: string
  location: string
  result: string
  resultLabel: string
  summary: string
  highlights?: string[]
  accent: string
  icon: typeof GraduationCap
}

const education: EducationEntry[] = [
  {
    degree: "BSc in Computer Science & Engineering",
    institution: "American International University Bangladesh",
    short: "AIUB",
    period: "2023 — 2027",
    location: "Dhaka, Bangladesh",
    result: "CGPA 3.75+",
    resultLabel: "Ongoing",
    summary:
      "Pursuing a major in Machine Learning. Recipient of the Dean's Award at AIUB for academic performance. Coursework spans algorithms, databases, software engineering and applied ML.",
    highlights: ["Dean's Award", "Major: Machine Learning"],
    accent: "from-primary to-primary-2",
    icon: GraduationCap,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Shaheed Police Smrity College",
    short: "Science Group",
    period: "2020 — 2022",
    location: "Dhaka, Bangladesh",
    result: "GPA 5.00",
    resultLabel: "out of 5.00",
    summary:
      "Completed HSC in the Science group — Physics, Chemistry, Biology and ICT — finishing with a perfect 5.00 GPA.",
    accent: "from-accent to-primary",
    icon: Award,
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Monipur High School and College",
    short: "Science Group",
    period: "2018 — 2020",
    location: "Dhaka, Bangladesh",
    result: "GPA 5.00",
    resultLabel: "out of 5.00",
    summary:
      "Completed SSC in the Science group with a perfect 5.00 GPA — the foundation for everything I build today.",
    accent: "from-primary-2 to-accent",
    icon: BookOpen,
  },
]

const achievements = [
  {
    metric: "Dean's",
    label: "Award · AIUB",
    sub: "Academic recognition",
  },
  {
    metric: "ML",
    label: "Major · AIUB",
    sub: "Machine Learning track",
  },
  {
    metric: "3.75+",
    label: "AIUB CGPA",
    sub: "Ongoing · BSc CSE",
  },
  {
    metric: "5.00",
    label: "HSC GPA",
    sub: "Shaheed Police Smrity",
  },
  {
    metric: "5.00",
    label: "SSC GPA",
    sub: "Monipur High School",
  },
  {
    metric: "4+",
    label: "Projects Shipped",
    sub: "C# · Python · ML",
  },
]

type Skill = {
  name: string
  category: string
  /** simpleicons CDN slug — see https://simpleicons.org */
  slug: string
  /** Optional hex color override (without #) for dark backgrounds */
  color?: string
  /** Optional HD full-color icon URL override (skips simpleicons CDN) */
  iconUrl?: string
}

const skills: Skill[] = [
  {
    name: "C#",
    category: "Languages",
    slug: "csharp",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  },
  { name: ".NET / WinForms", category: "Frameworks", slug: "dotnet", color: "8B7BFF" },
  { name: "Python", category: "Languages", slug: "python", color: "5BA7FF" },
  {
    name: "SQL Server",
    category: "Database",
    slug: "microsoftsqlserver",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
  },
  { name: "JSON", category: "Data", slug: "json", color: "C7CBD1" },
  { name: "Git", category: "Tooling", slug: "git", color: "FF7043" },
  { name: "GitHub", category: "Tooling", slug: "github", color: "FFFFFF" },
  {
    name: "Adobe Premiere Pro",
    category: "Creative",
    slug: "adobepremierepro",
    iconUrl:
      "https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg",
  },
  {
    name: "Adobe Photoshop",
    category: "Creative",
    slug: "adobephotoshop",
    iconUrl:
      "https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg",
  },
  { name: "Blender", category: "3D / Creative", slug: "blender", color: "FF9A3D" },
  {
    name: "MS PowerPoint",
    category: "Productivity",
    slug: "microsoftpowerpoint",
    iconUrl: "https://img.icons8.com/color/240/microsoft-powerpoint-2019.png",
  },
  { name: "Machine Learning", category: "Specialization", slug: "scikitlearn", color: "FFA94D" },
]

const skillGroups = [
  { label: "Development", icon: Code2, accent: "from-primary to-primary-2" },
  { label: "Machine Learning", icon: Brain, accent: "from-primary-2 to-accent" },
  { label: "Creative & 3D", icon: Palette, accent: "from-accent to-primary" },
]

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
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

export function Education() {
  return (
    <section
      id="education"
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="Education"
    >
      {/* Decorative orbs */}
      <GradientOrb
        color="primary"
        size="xl"
        speed="slower"
        className="-left-48 top-20 opacity-25"
      />
      <GradientOrb
        color="accent"
        size="lg"
        speed="slow"
        className="-right-32 bottom-10 opacity-30"
      />

      {/* Grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,119,198,0.08),transparent_60%)]"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="Education"
          title="Academic journey & results."
          subtitle="CSE student at AIUB majoring in Machine Learning — Dean's Award recipient, 3.75+ CGPA, and a perfect 5.00 GPA at both HSC and SSC."
        />

        {/* Education timeline grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {education.map((e, idx) => {
            const Icon = e.icon
            return (
              <motion.article
                key={e.institution}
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
                    e.accent,
                  )}
                />

                {/* Top row: icon + index */}
                <div className="relative flex items-start justify-between">
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-glow-sm",
                      e.accent,
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted/60">
                    0{idx + 1}
                  </span>
                </div>

                {/* Result chip */}
                <div className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-bg/40 px-3 py-1">
                  <Trophy className="h-3 w-3 text-primary" strokeWidth={2.5} />
                  <span className="font-mono text-[11px] font-semibold tracking-wide text-text">
                    {e.result}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-text-muted">
                    {e.resultLabel}
                  </span>
                </div>

                {/* Degree + institution */}
                <h3 className="relative mt-5 font-display text-lg md:text-xl font-semibold leading-snug text-text">
                  {e.degree}
                </h3>
                <p className="relative mt-1.5 text-sm text-text-muted">
                  {e.institution}{" "}
                  <span className="text-primary/80 font-mono tracking-tight">
                    · {e.short}
                  </span>
                </p>

                {/* Summary */}
                <p className="relative mt-4 text-sm leading-relaxed text-text/80">
                  {e.summary}
                </p>

                {/* Highlights (e.g. Dean's Award, ML major) */}
                {e.highlights && e.highlights.length > 0 && (
                  <ul className="relative mt-4 flex flex-wrap gap-2">
                    {e.highlights.map((h) => (
                      <li
                        key={h}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
                          "border border-primary/30 bg-primary/10",
                          "text-[11px] font-mono tracking-tight text-primary",
                        )}
                      >
                        <Sparkles className="h-3 w-3" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Footer meta */}
                <div className="relative mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/60 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                    <CalendarDays className="h-3.5 w-3.5 text-text-muted/70" />
                    {e.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                    <MapPin className="h-3.5 w-3.5 text-text-muted/70" />
                    {e.location}
                  </span>
                </div>
              </motion.article>
            )
          })}
        </motion.div>

        {/* Achievements strip */}
        <div className="mt-24 md:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <Badge variant="accent">
              <Trophy className="h-3 w-3" /> Achievements
            </Badge>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-text">
              Results that compound over time.
            </h3>
            <p className="max-w-xl text-sm md:text-base text-text-muted">
              A snapshot of the academic milestones and recognition I&apos;ve
              earned so far.
            </p>
          </motion.div>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="relative mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-stretch gap-px overflow-hidden rounded-3xl border border-border bg-border/60"
          >
            {achievements.map((a, idx) => (
              <motion.li
                key={a.label}
                variants={fadeUp}
                className="group relative flex flex-col items-center justify-center gap-1 bg-bg/60 px-3 py-6 md:py-7 transition-colors hover:bg-surface/70"
              >
                <span className="font-display text-2xl md:text-3xl font-semibold tracking-tight bg-gradient-to-br from-text via-text to-primary bg-clip-text text-transparent">
                  {a.metric}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-muted/80 text-center">
                  {a.label}
                </span>
                <span className="text-[10px] text-text-muted/60 text-center">
                  {a.sub}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-2 text-[9px] font-mono uppercase tracking-[0.18em] text-text-muted/40"
                >
                  0{idx + 1}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Skills & Tools */}
        <div className="mt-24 md:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <Badge variant="primary">
              <Sparkles className="h-3 w-3" /> Skills & Tools
            </Badge>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-text">
              Stack I build and create with.
            </h3>
            <p className="max-w-xl text-sm md:text-base text-text-muted">
              Languages, frameworks and creative tools I use across software
              development, machine learning and content creation.
            </p>
          </motion.div>

          {/* Category pills */}
          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {skillGroups.map((g) => {
              const Icon = g.icon
              return (
                <motion.li key={g.label} variants={fadeUp}>
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5",
                      "border border-border bg-surface/40 backdrop-blur-sm",
                      "text-xs font-mono tracking-tight text-text-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br text-white",
                        g.accent,
                      )}
                    >
                      <Icon className="h-3 w-3" />
                    </span>
                    {g.label}
                  </span>
                </motion.li>
              )
            })}
          </motion.ul>

          {/* Skill grid */}
          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
          >
            {skills.map((s) => {
              const iconUrl =
                s.iconUrl ??
                (s.color
                  ? `https://cdn.simpleicons.org/${s.slug}/${s.color}`
                  : `https://cdn.simpleicons.org/${s.slug}`)
              return (
                <motion.li
                  key={s.name}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={cn(
                    "group relative flex flex-col items-center justify-center gap-3",
                    "rounded-2xl border border-border bg-surface/40 backdrop-blur-sm",
                    "px-4 py-6 text-center overflow-hidden",
                    "transition-colors hover:border-primary/50 hover:bg-surface/70",
                  )}
                >
                  {/* Hover aura */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-6 -top-10 h-20 rounded-full bg-primary/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Logo */}
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-border/60 bg-bg/60">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={iconUrl}
                      alt={`${s.name} logo`}
                      width={28}
                      height={28}
                      loading="lazy"
                      className="h-7 w-7 transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* Name */}
                  <span className="relative font-display text-sm font-semibold leading-tight text-text">
                    {s.name}
                  </span>

                  {/* Category */}
                  <span className="relative text-[10px] font-mono uppercase tracking-[0.16em] text-text-muted/70">
                    {s.category}
                  </span>
                </motion.li>
              )
            })}
          </motion.ul>
        </div>
      </Container>
    </section>
  )
}
