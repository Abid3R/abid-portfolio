"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Mail,
  MessageSquare,
  Send,
  MapPin,
  Clock,
  Phone,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import { GradientOrb } from "@/components/ui/GradientOrb"
import { cn } from "@/lib/utils"

const contactMeta = [
  {
    icon: Mail,
    label: "Email",
    value: "shafaitjamilabid1234@gmail.com",
    href: "mailto:shafaitjamilabid1234@gmail.com",
    accent: "from-primary to-primary-2",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1409-553140",
    href: "tel:+8801409553140",
    accent: "from-accent to-primary",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Middle Paikpara, Dhaka",
    href: null,
    accent: "from-primary-2 to-accent",
  },
  {
    icon: Clock,
    label: "Reply within",
    value: "≈ 24 hours",
    href: null,
    accent: "from-primary to-accent",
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

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === "sending") return
    setStatus("sending")
    setTimeout(() => {
      setStatus("sent")
      ;(e.target as HTMLFormElement).reset()
      setTimeout(() => setStatus("idle"), 4000)
    }, 900)
  }

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="Contact"
    >
      {/* Decorative orbs */}
      <GradientOrb
        color="primary"
        size="xl"
        speed="slower"
        className="-right-48 top-10 opacity-30"
      />
      <GradientOrb
        color="accent"
        size="lg"
        speed="slow"
        className="-left-32 bottom-20 opacity-25"
      />

      {/* Radial backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(120,119,198,0.1),transparent_60%)]"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something memorable."
          subtitle="Have a project in mind, a role to fill, or just a curious idea? Drop a message — I read every one."
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-[1.05fr_1fr]">
          {/* Left: Contact form card */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="relative rounded-3xl border border-border bg-surface/40 backdrop-blur-sm p-7 md:p-10 overflow-hidden"
          >
            {/* Subtle gradient sheen */}
            <div
              aria-hidden="true"
              className="absolute -top-40 -right-40 h-72 w-72 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl"
            />

            <motion.div
              variants={fadeUp}
              className="relative flex items-center gap-3"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-glow-sm">
                <MessageSquare className="h-5 w-5" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-display font-semibold text-text">
                  Send a message
                </span>
                <span className="text-xs text-text-muted">
                  Pitch a project, ask a question, or say hi.
                </span>
              </div>
            </motion.div>

            <form onSubmit={handleSubmit} className="relative mt-8 space-y-5">
              <motion.div variants={fadeUp} className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className={cn(
                      "w-full rounded-2xl border border-border bg-bg/50 px-4 py-3 text-sm text-text placeholder:text-text-muted/60",
                      "transition-all duration-200 outline-none",
                      "hover:border-text-muted/40",
                      "focus:border-primary focus:ring-2 focus:ring-primary/30 focus:bg-bg",
                    )}
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={cn(
                      "w-full rounded-2xl border border-border bg-bg/50 px-4 py-3 text-sm text-text placeholder:text-text-muted/60",
                      "transition-all duration-200 outline-none",
                      "hover:border-text-muted/40",
                      "focus:border-primary focus:ring-2 focus:ring-primary/30 focus:bg-bg",
                    )}
                  />
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-2">
                <label
                  htmlFor="subject"
                  className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-muted"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="What's the project about?"
                  className={cn(
                    "w-full rounded-2xl border border-border bg-bg/50 px-4 py-3 text-sm text-text placeholder:text-text-muted/60",
                    "transition-all duration-200 outline-none",
                    "hover:border-text-muted/40",
                    "focus:border-primary focus:ring-2 focus:ring-primary/30 focus:bg-bg",
                  )}
                />
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-muted"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="A few lines about your goals, timeline, and budget…"
                  className={cn(
                    "w-full rounded-2xl border border-border bg-bg/50 px-4 py-3 text-sm text-text placeholder:text-text-muted/60 resize-none",
                    "transition-all duration-200 outline-none",
                    "hover:border-text-muted/40",
                    "focus:border-primary focus:ring-2 focus:ring-primary/30 focus:bg-bg",
                  )}
                />
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2"
              >
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-muted/70">
                  No spam — promise.
                </p>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={status === "sending"}
                  className="min-w-[160px] justify-center"
                >
                  {status === "idle" && (
                    <>
                      Send message <Send className="h-4 w-4" />
                    </>
                  )}
                  {status === "sending" && (
                    <>
                      Sending<span className="ml-1 animate-pulse">…</span>
                    </>
                  )}
                  {status === "sent" && (
                    <>
                      Message sent <CheckCircle2 className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </motion.div>
            </form>
          </motion.div>

          {/* Right: meta */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-6"
          >
            {/* Direct email CTA card */}
            <motion.a
              href="mailto:shafaitjamilabid1234@gmail.com"
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="group relative rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-bg/40 to-accent/10 p-7 overflow-hidden block"
            >
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-glow-sm">
                <Mail className="h-5 w-5" />
              </span>
              <h3 className="relative mt-5 font-display text-2xl md:text-[26px] font-semibold leading-tight text-text">
                Email is the fastest way.
              </h3>
              <p className="relative mt-3 text-sm md:text-[15px] text-text-muted leading-relaxed">
                Drop a line about your project, role, or idea — I usually reply
                within a day.
              </p>
              <span
                className={cn(
                  "relative mt-6 inline-flex items-center gap-2 rounded-2xl border border-border bg-bg/60 backdrop-blur-sm px-4 py-2.5",
                  "text-sm font-medium text-text",
                  "transition-all duration-200",
                  "group-hover:border-primary/60 group-hover:bg-bg group-hover:text-primary",
                )}
              >
                shafaitjamilabid1234@gmail.com
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>

            {/* Meta list */}
            <motion.ul
              variants={stagger}
              className="rounded-3xl border border-border bg-surface/40 backdrop-blur-sm divide-y divide-border/60 overflow-hidden"
            >
              {contactMeta.map((item) => {
                const Icon = item.icon
                const content = (
                  <div className="flex items-center gap-4 p-5">
                    <span
                      className={cn(
                        "inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-glow-sm",
                        item.accent,
                      )}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="flex flex-col leading-tight">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted/70">
                        {item.label}
                      </span>
                      <span className="mt-1 font-display font-semibold text-text">
                        {item.value}
                      </span>
                    </div>
                    {item.href && (
                      <ArrowUpRight className="ml-auto h-4 w-4 text-text-muted transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </div>
                )

                return (
                  <motion.li
                    key={item.label}
                    variants={fadeUp}
                    className="group transition-colors hover:bg-bg/40"
                  >
                    {item.href ? (
                      <a href={item.href} className="block">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </motion.li>
                )
              })}
            </motion.ul>

            {/* Availability badge */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3 rounded-2xl border border-border bg-bg/40 backdrop-blur-sm px-5 py-4"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-sm text-text">
                Currently{" "}
                <span className="font-semibold text-text">
                  available
                </span>{" "}
                for freelance &amp; collaboration
              </span>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
