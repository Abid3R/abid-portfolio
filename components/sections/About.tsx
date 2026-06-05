"use client"

import { motion } from "framer-motion"
import {
  Sparkles,
  MapPin,
  GraduationCap,
  Coffee,
  Briefcase,
  Calendar,
  Building2,
} from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Badge } from "@/components/ui/Badge"
import { GradientOrb } from "@/components/ui/GradientOrb"
import { cn } from "@/lib/utils"

type ToolLogo = {
  name: string
  slug: string
  color: string
}

type ExperienceItem = {
  role: string
  company: string
  period: string
  location: string
  description: string
  tools: ToolLogo[]
  accent: string
}

const experience: ExperienceItem[] = [
  {
    role: "Private Tutor",
    company: "Self-Employed · AIUB",
    period: "2023 — Present",
    location: "Dhaka",
    description:
      "Tutoring peers in C#, Python and databases — small WinForms apps and SQL drills that make ideas click.",
    tools: [
      { name: "C#", slug: "csharp", color: "9B6DFF" },
      { name: "Python", slug: "python", color: "5BA7FF" },
      { name: "SQL Server", slug: "microsoftsqlserver", color: "FF6B6B" },
      { name: "PowerPoint", slug: "microsoftpowerpoint", color: "FF8A50" },
    ],
    accent: "from-primary to-primary-2",
  },
  {
    role: "Video Editor & Content Creator",
    company: "Vortex Saints",
    period: "2019 — 2021",
    location: "Remote",
    description:
      "Edited long-form gaming content end-to-end — cuts, thumbnails and simple 3D intros.",
    tools: [
      { name: "Premiere Pro", slug: "adobepremierepro", color: "B49CFF" },
      { name: "Photoshop", slug: "adobephotoshop", color: "5BBDFF" },
      { name: "Blender", slug: "blender", color: "FF9A3D" },
    ],
    accent: "from-accent to-primary",
  },
]

const factCards = [
  {
    icon: MapPin,
    label: "Based in",
    value: "Middle Paikpara, Dhaka",
  },
  {
    icon: GraduationCap,
    label: "Studying",
    value: "Computer Science",
  },
  {
    icon: Coffee,
    label: "Currently",
    value: "Open to freelance & collaboration",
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

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="About"
    >
      {/* Decorative orbs */}
      <GradientOrb
        color="primary"
        size="xl"
        speed="slower"
        className="-left-40 top-20 opacity-30"
      />
      <GradientOrb
        color="accent"
        size="lg"
        speed="slow"
        className="-right-32 bottom-10 opacity-30"
      />

      {/* Radial backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(120,119,198,0.08),transparent_60%)]"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="About"
          title="Student, tutor, builder — chasing the craft of clean software."
          subtitle="I'm a CSE undergrad at AIUB majoring in Machine Learning. I split my time between coursework, tutoring peers, and shipping small projects that teach me something new."
        />

        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Bio + facts */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <motion.div variants={fadeUp} className="space-y-4">
              <Badge variant="primary">
                <Sparkles className="h-3 w-3" /> The story
              </Badge>
              <div className="space-y-4 text-base md:text-lg text-text-muted leading-relaxed">
                <p>
                  I&apos;m{" "}
                  <span className="text-text font-medium">Shafayat Jamil</span>{" "}
                  — friends call me Abid. I&apos;m an undergrad at American
                  International University-Bangladesh, currently maintaining a{" "}
                  <span className="text-text font-medium">3.75+ CGPA</span> and
                  pursuing a major in{" "}
                  <span className="text-text font-medium">Machine Learning</span>
                  .
                </p>
                <p>
                  Outside of class I tutor fellow students in C#, Python and
                  databases, and I spend my off-hours building WinForms tools,
                  poking at small Python projects, and turning ideas into
                  interfaces like the one you&apos;re reading right now.
                </p>
                <p>
                  Before university, I spent a couple of years editing video and
                  designing graphics for a small content team — that&apos;s where
                  I picked up an eye for{" "}
                  <span className="text-text font-medium">motion</span>,{" "}
                  <span className="text-text font-medium">color</span> and{" "}
                  <span className="text-text font-medium">composition</span>,
                  and learned that the details are the difference between okay
                  and memorable.
                </p>
              </div>
            </motion.div>

            {/* Fact cards */}
            <motion.div
              variants={fadeUp}
              className="grid gap-3 sm:grid-cols-3 mt-2"
            >
              {factCards.map((fact) => {
                const Icon = fact.icon
                return (
                  <div
                    key={fact.label}
                    className="group relative rounded-2xl border border-border bg-surface/40 backdrop-blur-sm p-4 transition-colors hover:border-primary/40 hover:bg-surface/70"
                  >
                    <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/0 to-accent/0 opacity-0 group-hover:from-primary/10 group-hover:to-accent/10 group-hover:opacity-100 transition-opacity blur-md -z-10" />
                    <Icon className="h-4 w-4 text-primary" />
                    <p className="mt-3 text-[10px] font-mono uppercase tracking-[0.18em] text-text-muted">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-text">
                      {fact.value}
                    </p>
                  </div>
                )
              })}
            </motion.div>
          </motion.div>

          {/* Compact Experience Timeline */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <motion.div variants={fadeUp}>
              <Badge variant="accent">
                <Briefcase className="h-3 w-3" /> Experience
              </Badge>
            </motion.div>

            <div className="relative">
              {/* Vertical rail */}
              <div
                aria-hidden="true"
                className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-border to-transparent"
              />

              <ul className="space-y-3">
                {experience.map((item, idx) => (
                  <motion.li
                    key={item.role}
                    variants={fadeUp}
                    whileHover={{ y: -2 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 24,
                    }}
                    className="relative pl-10"
                  >
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-0 top-3 flex h-8 w-8 items-center justify-center rounded-xl",
                        "bg-gradient-to-br text-white shadow-glow-sm",
                        item.accent,
                      )}
                    >
                      <Building2 className="h-3.5 w-3.5" />
                    </span>

                    <div className="group relative rounded-2xl border border-border bg-surface/40 backdrop-blur-sm p-4 overflow-hidden transition-colors hover:border-primary/40">
                      {/* Hover glow */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute -top-10 -right-10 h-24 w-24 rounded-full opacity-0 group-hover:opacity-100 blur-2xl transition-opacity bg-gradient-to-br",
                          item.accent,
                        )}
                      />

                      {/* Index marker */}
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 right-3 text-[10px] font-mono text-text-muted/50"
                      >
                        0{idx + 1}
                      </span>

                      <div className="relative">
                        <h3 className="font-display font-semibold text-text text-sm leading-tight pr-6">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-xs text-text-muted">
                          {item.company}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-mono text-text-muted/80">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-2.5 w-2.5" />
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-2.5 w-2.5" />
                            {item.location}
                          </span>
                        </div>

                        <p className="mt-2 text-xs text-text-muted leading-relaxed">
                          {item.description}
                        </p>

                        {/* Tool / brand logos */}
                        <ul className="relative mt-3 flex flex-wrap gap-1.5">
                          {item.tools.map((tool) => (
                            <li
                              key={tool.name}
                              className="inline-flex items-center gap-1 rounded-md border border-border bg-bg/60 px-1.5 py-0.5 text-[10px] font-mono tracking-tight text-text-muted transition-colors group-hover:text-text"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={`https://cdn.simpleicons.org/${tool.slug}/${tool.color}`}
                                alt=""
                                aria-hidden="true"
                                className="h-3 w-3"
                                loading="lazy"
                              />
                              {tool.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

      </Container>
    </section>
  )
}
