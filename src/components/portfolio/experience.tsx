'use client'

import { motion } from "framer-motion"
import { EXPERIENCES } from "./data"
import { SectionHeading } from "./section-heading"
import { cn } from "@/lib/utils"

const accentMap = {
  primary: "text-foreground border-foreground/40 bg-foreground/10",
  accent: "text-foreground/80 border-foreground/20 bg-foreground/5",
  muted: "text-muted-foreground border-border bg-muted",
  light: "text-foreground/60 border-border/60 bg-muted/60",
} as const

const dotColor = {
  primary: "bg-foreground",
  accent: "bg-foreground/70",
  muted: "bg-muted-foreground",
  light: "bg-foreground/50",
} as const

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Five years, five chapters"
          description="A timeline of the projects I've moderated, represented, and built across the Solana ecosystem."
        />

        <div className="mt-12 relative">
          {/* Vertical line — desktop on the left, mobile also on the left */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-6 w-px bg-gradient-to-b from-primary/40 via-accent/30 to-transparent" />

          <ol className="space-y-8 sm:space-y-10">
            {EXPERIENCES.map((exp, i) => (
              <motion.li
                key={`${exp.project}-${exp.year}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: "easeOut" }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Dot */}
                <div className="absolute left-0 top-1.5 flex items-center justify-center">
                  <div
                    className={cn(
                      "h-8 w-8 rounded-full border-2 flex items-center justify-center",
                      accentMap[exp.accent]
                    )}
                  >
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        dotColor[exp.accent]
                      )}
                    />
                  </div>
                </div>

                {/* Card */}
                <div className="glass rounded-2xl p-5 sm:p-6 hover:border-primary/30 transition-colors">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span
                      className={cn(
                        "font-mono text-xs font-bold rounded-md px-2 py-0.5 border",
                        accentMap[exp.accent]
                      )}
                    >
                      {exp.year}
                    </span>
                    <span className="rounded-md bg-white/5 border border-border px-2 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
                      {exp.type}
                    </span>
                    <span className="rounded-md bg-white/5 border border-border px-2 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
                      {exp.chain}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl sm:text-2xl font-bold leading-tight">
                    {exp.role} ·{" "}
                    <span className="text-gradient-sol">{exp.project}</span>
                  </h3>

                  <ul className="mt-3 space-y-2">
                    {exp.points.map((point, j) => (
                      <li
                        key={j}
                        className="flex gap-2 text-sm text-muted-foreground leading-relaxed"
                      >
                        <span
                          className={cn(
                            "mt-1.5 h-1.5 w-1.5 rounded-full shrink-0",
                            dotColor[exp.accent]
                          )}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
