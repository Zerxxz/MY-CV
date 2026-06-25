'use client'

import { motion } from "framer-motion"
import { ROLES, SKILLS, DEV_SKILLS } from "./data"
import { SectionHeading } from "./section-heading"
import { cn } from "@/lib/utils"

const accentMap = {
  primary: {
    text: "text-foreground",
    bg: "bg-foreground/10",
    border: "border-foreground/30",
    glow: "glow-primary",
  },
  accent: {
    text: "text-foreground/80",
    bg: "bg-foreground/5",
    border: "border-foreground/20",
    glow: "",
  },
  muted: {
    text: "text-muted-foreground",
    bg: "bg-muted",
    border: "border-border",
    glow: "",
  },
  light: {
    text: "text-foreground/60",
    bg: "bg-muted/60",
    border: "border-border/60",
    glow: "",
  },
} as const

export function Roles() {
  return (
    <section id="roles" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Roles"
          title="Four hats, one ecosystem"
          description="I wear multiple hats in web3 — these are the four core roles I play across communities and projects."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {ROLES.map((role, i) => {
            const a = accentMap[role.accent]
            return (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                className="group relative glass rounded-2xl p-6 overflow-hidden hover:border-foreground/40 transition-colors"
              >
                {/* glow corner */}
                <div
                  className={cn(
                    "absolute -top-12 -right-12 h-32 w-32 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition-opacity",
                    a.bg
                  )}
                />
                <div
                  className={cn(
                    "relative inline-flex h-12 w-12 items-center justify-center rounded-xl",
                    a.bg,
                    a.border,
                    "border"
                  )}
                >
                  <role.icon className={cn("h-6 w-6", a.text)} />
                </div>
                <h3 className="relative mt-4 text-lg font-bold">{role.title}</h3>
                <p className={cn("relative mt-1 text-xs font-medium", a.text)}>
                  {role.tagline}
                </p>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {role.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Community, data, code & AI"
          description="The four skill clusters I bring to any web3 project — from Discord ops to autonomous agents."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8">
          {/* Soft / web3 skills */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {SKILLS.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                className="glass rounded-2xl p-5 hover:border-foreground/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-foreground/10 border border-foreground/20 shrink-0">
                    <skill.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold">{skill.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dev skill bars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-5 glass rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Dev stack</h3>
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
                /dev
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Languages I write code in — from frontends to Move contracts.
            </p>

            <div className="mt-6 space-y-5">
              {DEV_SKILLS.map((skill, i) => (
                <DevSkillBar key={skill.name} skill={skill} delay={i * 0.1} />
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-border/60">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Languages
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md bg-foreground/10 border border-foreground/20 px-2.5 py-1 text-xs font-medium text-foreground">
                  Bahasa Indonesia · Native
                </span>
                <span className="rounded-md bg-foreground/5 border border-foreground/20 px-2.5 py-1 text-xs font-medium text-foreground/70">
                  English · Medium
                </span>
                <span className="rounded-md bg-foreground/5 border border-foreground/20 px-2.5 py-1 text-xs font-medium text-foreground/70">
                  日本語 · JLPT N4
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function DevSkillBar({
  skill,
  delay,
}: {
  skill: { name: string; level: number; color: string }
  delay: number
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{skill.name}</span>
        <span className="font-mono text-xs text-muted-foreground">
          {skill.level}%
        </span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: skill.color }}
        />
      </div>
    </div>
  )
}
