'use client'

import { motion } from "framer-motion"
import { ArrowUpRight, Sparkles, Hexagon, Zap } from "lucide-react"
import { SOCIALS } from "./data"

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg opacity-60 mask-fade-b pointer-events-none" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-foreground/10 blur-3xl pointer-events-none"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-20 h-80 w-80 rounded-full bg-foreground/10 blur-3xl pointer-events-none"
        animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Available for new web3 collaborations
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
              className="mt-6 font-bold tracking-tight text-5xl sm:text-6xl lg:text-7xl leading-[1.05]"
            >
              <span className="block text-muted-foreground text-2xl sm:text-3xl lg:text-4xl font-medium mb-3">
                Hi, I&apos;m
              </span>
              <span className="text-gradient-sol">0xAgia</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed"
            >
              <span className="text-foreground font-medium">5 years building in web3.</span>{" "}
              Moderator, ambassador, fullstack developer, and onchain data
              analyst — active across{" "}
              <span className="text-foreground font-semibold">Solana, Ethereum, Base & Sui</span> while
              shipping AI-native tooling.
            </motion.p>

            {/* Role chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {[
                "Moderator",
                "Ambassador",
                "Fullstack Dev",
                "Onchain Analyst",
                "Airdrop Hunter",
                "Builder on Base",
              ].map((role) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-1.5 rounded-lg glass px-3 py-1.5 text-sm font-medium"
                >
                  <Hexagon className="h-3 w-3 text-foreground/50" />
                  {role}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-sol px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity glow-primary"
              >
                <Zap className="h-4 w-4" />
                See my journey
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold hover:bg-white/5 transition-colors"
              >
                <Sparkles className="h-4 w-4 text-primary" />
                Work with me
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-8 flex items-center gap-3"
            >
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Find me
              </span>
              <div className="h-px flex-1 max-w-12 bg-border" />
              <div className="flex gap-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg glass hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: visual */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative mx-auto max-w-md"
            >
              <HeroVisual />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  )
}

function HeroVisual() {
  return (
    <div className="relative aspect-square w-full max-w-md mx-auto">
      {/* Rotating concentric rings */}
      <motion.div
        className="absolute inset-0 rounded-full border border-foreground/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-6 rounded-full border border-foreground/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-12 rounded-full border border-foreground/5"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />

      {/* Soft shadow ring behind PFP */}
      <div className="absolute inset-[18%] rounded-full bg-foreground/10 blur-2xl" />

      {/* PFP image */}
      <div className="absolute inset-[18%] rounded-full overflow-hidden glass-strong p-1">
        <div className="relative h-full w-full rounded-full overflow-hidden bg-muted">
          <img
            src="/pfp.jpg"
            alt="0xAgia profile picture"
            className="h-full w-full object-cover"
          />
          {/* subtle inner ring */}
          <div className="absolute inset-0 rounded-full ring-1 ring-foreground/10 pointer-events-none" />
        </div>
      </div>

      {/* Orbiting chips */}
      {[
        { label: "MOD", angle: 0, color: "text-foreground" },
        { label: "DEV", angle: 90, color: "text-foreground/80" },
        { label: "AI", angle: 180, color: "text-muted-foreground" },
        { label: "DATA", angle: 270, color: "text-foreground/60" },
      ].map((chip, i) => {
        const radius = 50
        const rad = (chip.angle * Math.PI) / 180
        const x = Math.cos(rad) * radius
        const y = Math.sin(rad) * radius
        return (
          <motion.div
            key={chip.label}
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `translate(-50%, -50%) translate(${x}%, ${y}%)`,
            }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
          >
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.5,
              }}
              className={`glass-strong rounded-lg px-2.5 py-1 text-[10px] font-mono font-bold ${chip.color}`}
            >
              {chip.label}
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}
