"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X, Github, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/Button"

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean) as Element[]
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden"
    else document.body.style.overflow = ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const handleNavClick = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
        className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4 md:pt-6"
      >
        <nav
          className={cn(
            "w-full max-w-6xl flex items-center justify-between gap-4 rounded-full transition-all duration-300",
            "border border-border/60",
            scrolled
              ? "bg-bg/70 backdrop-blur-xl shadow-glow-sm py-2.5 px-3 md:px-4"
              : "bg-bg/40 backdrop-blur-md py-3 px-4 md:px-5",
          )}
        >
          {/* Logo */}
          <Link
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="flex items-center gap-2 shrink-0 group"
            aria-label="Abid - Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-2 text-white font-display font-semibold text-sm shadow-glow-sm transition-transform group-hover:scale-105">
              A
              <span className="absolute -inset-px rounded-full bg-gradient-to-br from-primary/0 to-accent/40 opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="text-sm font-display font-semibold text-text">Abid</span>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-text-muted">
                Portfolio
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1 mx-auto">
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={cn(
                      "relative px-4 py-2 rounded-full text-sm font-medium transition-colors",
                      "hover:text-text",
                      isActive ? "text-text" : "text-text-muted",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-surface/70 border border-border"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Right side actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://github.com/Abid3R"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/40 text-text-muted hover:text-text hover:border-primary/40 hover:bg-surface transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <Button
              size="sm"
              variant="primary"
              className="hidden md:inline-flex"
              onClick={() => handleNavClick("#contact")}
              rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
            >
              Get in touch
            </Button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/40 text-text hover:bg-surface transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <button
              aria-label="Close menu overlay"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-bg/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as const }}
              className="relative mx-4 mt-24 rounded-3xl border border-border bg-surface/90 backdrop-blur-xl p-6 shadow-glow"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.3 }}
                  >
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="w-full flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" />
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-border flex items-center gap-2">
                <a
                  href="https://github.com/Abid3R"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface/60 py-2.5 text-sm text-text-muted hover:text-text transition-colors"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <Button
                  size="sm"
                  variant="primary"
                  className="flex-1"
                  onClick={() => handleNavClick("#contact")}
                  rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
                >
                  Contact
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
