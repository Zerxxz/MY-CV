'use client'

import { motion } from "framer-motion"
import { CHAINS, DAOS } from "./data"
import { SectionHeading } from "./section-heading"
import { ChainLogo } from "./chain-logos"
import { cn } from "@/lib/utils"

const daoAccentMap = {
  primary: "text-foreground border-foreground/30 bg-foreground/10",
  accent: "text-foreground/80 border-foreground/20 bg-foreground/5",
  muted: "text-muted-foreground border-border bg-muted",
  light: "text-foreground/60 border-border/60 bg-muted/60",
} as const

export function Chains() {
  return (
    <section id="chains" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ecosystems"
          title="Four chains I'm active on"
          description="Where I build, moderate, farm airdrops, and contribute to DAOs — Solana is home, but I'm growing multi-chain."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CHAINS.map((chain, i) => (
            <motion.div
              key={chain.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl p-6 flex flex-col hover:border-foreground/30 transition-colors overflow-hidden"
            >
              {/* Logo badge */}
              <div className="flex items-start justify-between">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm border border-border overflow-hidden">
                  <ChainLogo
                    chain={chain.logoKey}
                    className={
                      chain.logoKey === "solana"
                        ? "h-9 w-9"
                        : chain.logoKey === "ethereum"
                        ? "h-8 w-8"
                        : chain.logoKey === "base"
                        ? "h-10 w-10"
                        : "h-10 w-10"
                    }
                  />
                </div>
                <span className="rounded-md bg-foreground/5 border border-border px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  {chain.ticker}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold">{chain.name}</h3>
              <p className="mt-1 text-xs font-medium text-foreground/70">
                {chain.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {chain.description}
              </p>

              {/* bottom border accent on hover */}
              <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Daos() {
  return (
    <section id="daos" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="DAOs"
          title="Communities I help govern"
          description="Member and contributor across three DAOs — from Indonesian community building to creator economy and DeFi capital."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {DAOS.map((dao, i) => (
            <motion.div
              key={dao.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl p-6 hover:border-foreground/30 transition-colors overflow-hidden"
            >
              <div className="flex items-start justify-between">
                <div
                  className={cn(
                    "inline-flex h-12 w-12 items-center justify-center rounded-xl border",
                    daoAccentMap[dao.accent]
                  )}
                >
                  <dao.icon className="h-6 w-6" />
                </div>
                <span
                  className={cn(
                    "rounded-md border px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest",
                    daoAccentMap[dao.accent]
                  )}
                >
                  DAO
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold">{dao.name}</h3>
              <p className="mt-1 text-xs font-medium text-foreground/70">
                {dao.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {dao.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
