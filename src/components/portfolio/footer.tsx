'use client'

import { motion } from "framer-motion"
import { Hexagon, ArrowUpRight, Mail } from "lucide-react"
import { SOCIALS, LANGUAGES, NAV_LINKS } from "./data"
import { SectionHeading } from "./section-heading"

export function Footer() {
  return (
    <footer id="contact" className="relative pt-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build onchain together"
          description="Looking for a moderator, ambassador, fullstack dev, or onchain analyst for your Solana project? Let's talk."
          align="center"
        />

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-12 relative overflow-hidden rounded-3xl glass-strong p-8 sm:p-12"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Available for new projects
              </div>
              <h3 className="mt-4 text-2xl sm:text-3xl font-bold leading-tight">
                Reach out on{" "}
                <span className="text-gradient-sol">X, Discord, or Telegram</span>
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                I respond fastest on X. Drop a DM with what you're building — I'm
                happy to jump on a call to discuss community, code, or onchain data.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group glass rounded-2xl p-4 hover:border-primary/40 transition-colors flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <s.icon className="h-5 w-5 text-primary" />
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{s.label}</div>
                    <div className="text-xs text-muted-foreground font-mono">
                      {s.handle}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="relative mt-8 pt-6 border-t border-border/60">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground mb-3">
              <Mail className="h-3.5 w-3.5" />
              Languages I speak
            </div>
            <div className="grid sm:grid-cols-2 gap-4 max-w-xl">
              {LANGUAGES.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {lang.level}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-sol"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-border/60 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Hexagon className="h-5 w-5 text-primary" />
            <span className="font-mono text-sm font-bold">
              <span className="text-gradient-sol">0xAgia</span>
            </span>
            <span className="text-xs text-muted-foreground ml-2">
              · web3 builder
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 justify-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="text-xs text-muted-foreground font-mono">
            © {new Date().getFullYear()} 0xAgia · Built on Solana energy
          </div>
        </div>
      </div>
    </footer>
  )
}
