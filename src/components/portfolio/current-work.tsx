'use client'

import { motion } from "framer-motion"
import { CURRENT_WORK, TOOLS } from "./data"
import { SectionHeading } from "./section-heading"
import { cn } from "@/lib/utils"

const categoryColors: Record<string, string> = {
  Social: "text-foreground border-foreground/30 bg-foreground/10",
  Dev: "text-foreground/80 border-foreground/20 bg-foreground/5",
  Data: "text-muted-foreground border-border bg-muted",
  Design: "text-foreground/60 border-border/60 bg-muted/60",
}

export function CurrentWork() {
  return (
    <section id="now" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Now"
          title="What I'm building right now"
          description="The five things I'm actively working on this season — from validator infra to building on Base."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {CURRENT_WORK.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl p-6 overflow-hidden hover:border-foreground/40 transition-colors"
            >
              <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-start justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-foreground/10 border border-foreground/20">
                  <item.icon className="h-6 w-6 text-foreground" />
                </div>
                <span className="rounded-full bg-foreground/10 border border-foreground/30 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest text-foreground">
                  {item.status}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Tools() {
  return (
    <section id="tools" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tools"
          title="The toolbox I run on"
          description="Apps and platforms I use daily — from community ops to onchain analytics to AI-assisted deploys."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="group glass rounded-2xl p-5 flex items-start gap-4 hover:border-foreground/30 transition-colors"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-foreground/5 border border-border shrink-0 group-hover:bg-foreground/10 group-hover:border-foreground/30 transition-colors">
                <tool.icon className="h-6 w-6 text-foreground/80 group-hover:text-foreground transition-colors" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-semibold">{tool.name}</h3>
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-widest border",
                      categoryColors[tool.category]
                    )}
                  >
                    {tool.category}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
