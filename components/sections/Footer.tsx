"use client"

import { motion } from "framer-motion"
import {
  Github,
  Linkedin,
  Facebook,
  Mail,
  ArrowUpRight,
  ArrowUp,
  Heart,
} from "lucide-react"
import { Container } from "@/components/ui/Container"
import { GradientOrb } from "@/components/ui/GradientOrb"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
]

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Abid3R",
    icon: Github,
    handle: "@Abid3R",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shafayat-jamil-43698a291/",
    icon: Linkedin,
    handle: "in/shafayat-jamil",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/shafait.abid",
    icon: Facebook,
    handle: "shafait.abid",
  },
  {
    label: "Email",
    href: "mailto:shafaitjamilabid1234@gmail.com",
    icon: Mail,
    handle: "shafaitjamilabid1234@gmail.com",
  },
]

const resources = [
  { label: "Download CV", href: "/cv.pdf", external: true },
  { label: "Source on GitHub", href: "https://github.com/Abid3R", external: true },
  { label: "RSS Feed", href: "/rss.xml", external: false },
  { label: "Uses / Stack", href: "#about", external: false },
]

export function Footer() {
  const year = new Date().getFullYear()

  function scrollToTop() {
    if (typeof window === "undefined") return
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      className="relative pt-24 md:pt-32 pb-10 overflow-hidden border-t border-border/60"
      aria-label="Footer"
    >
      {/* Decorative orbs */}
      <GradientOrb
        color="primary"
        size="xl"
        speed="slower"
        className="-left-40 -bottom-20 opacity-20"
      />
      <GradientOrb
        color="accent"
        size="lg"
        speed="slow"
        className="-right-32 -top-10 opacity-20"
      />

      {/* Top hairline gradient */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />

      <Container className="relative">
        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-bg/40 to-accent/10 p-8 md:p-12 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          />

          <div className="relative grid gap-6 md:grid-cols-[1.5fr_1fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Let&apos;s collaborate
              </span>
              <h3 className="mt-4 font-display text-3xl md:text-5xl font-semibold leading-[1.05] tracking-tight text-text">
                Got an idea worth{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-primary-2 bg-clip-text text-transparent">
                  building
                </span>
                ?
              </h3>
              <p className="mt-4 max-w-xl text-sm md:text-base text-text-muted leading-relaxed">
                I&apos;m taking on a small number of new engagements this
                quarter. Let&apos;s talk through scope, timeline, and how to
                ship something memorable together.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-stretch gap-3 md:justify-self-end">
              <a
                href="#contact"
                className={cn(
                  "group inline-flex items-center justify-center gap-2 rounded-2xl",
                  "bg-gradient-to-br from-primary to-accent text-white",
                  "px-5 py-3 text-sm font-semibold",
                  "shadow-glow-sm transition-all duration-200",
                  "hover:shadow-glow-md hover:-translate-y-0.5",
                )}
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="mailto:shafaitjamilabid1234@gmail.com"
                className={cn(
                  "group inline-flex items-center justify-center gap-2 rounded-2xl",
                  "border border-border bg-bg/60 backdrop-blur-sm text-text",
                  "px-5 py-3 text-sm font-medium",
                  "transition-all duration-200",
                  "hover:border-primary/60 hover:text-primary hover:bg-bg",
                )}
              >
                <Mail className="h-4 w-4" />
                shafaitjamilabid1234@gmail.com
              </a>
            </div>
          </div>
        </motion.div>

        {/* Main footer grid */}
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          {/* Brand block */}
          <div className="md:col-span-5">
            <a
              href="#"
              className="inline-flex items-center gap-2 group"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white font-display font-bold text-sm shadow-glow-sm">
                A
              </span>
              <span className="font-display text-lg font-semibold text-text">
                abid<span className="text-primary">.</span>dev
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm text-text-muted leading-relaxed">
              Designer-engineer crafting interfaces that feel calm, fast, and
              intentional. Available for product, marketing, and brand work
              worldwide.
            </p>

            {/* Socials */}
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                      aria-label={s.label}
                      className={cn(
                        "group inline-flex h-10 w-10 items-center justify-center rounded-2xl",
                        "border border-border bg-surface/40 backdrop-blur-sm text-text-muted",
                        "transition-all duration-200",
                        "hover:border-primary/60 hover:text-primary hover:-translate-y-0.5 hover:bg-bg",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Nav links */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.22em] text-text-muted">
              Navigate
            </h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-text/80 transition-colors hover:text-text"
                  >
                    <span className="h-px w-3 bg-border transition-all group-hover:w-6 group-hover:bg-primary" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.22em] text-text-muted">
              Resources
            </h4>
            <ul className="mt-5 space-y-3">
              {resources.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    target={r.external ? "_blank" : undefined}
                    rel={r.external ? "noreferrer" : undefined}
                    className="group inline-flex items-center gap-2 text-sm text-text/80 transition-colors hover:text-text"
                  >
                    {r.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-text-muted/60 transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Social handles */}
            <div className="mt-8 rounded-2xl border border-border bg-surface/30 backdrop-blur-sm p-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-text-muted/70">
                Find me online
              </span>
              <ul className="mt-3 space-y-2">
                {socials.slice(0, 3).map((s) => (
                  <li
                    key={s.label}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-text-muted">{s.label}</span>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-text/90 transition-colors hover:text-primary"
                    >
                      {s.handle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-14 flex flex-col-reverse gap-6 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-muted">
            &copy; {year} Abid. Designed &amp; built with{" "}
            <Heart className="inline h-3 w-3 text-primary fill-current" />{" "}
            using Next.js, Tailwind &amp; Framer Motion.
          </p>

          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-text-muted/70">
              v1.0 · {year}
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className={cn(
                "group inline-flex items-center gap-2 rounded-2xl",
                "border border-border bg-surface/40 backdrop-blur-sm",
                "px-3.5 py-2 text-xs font-medium text-text-muted",
                "transition-all duration-200",
                "hover:border-primary/60 hover:text-primary hover:-translate-y-0.5",
              )}
            >
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
              Back to top
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
