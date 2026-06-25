'use client'

import { motion } from "framer-motion"
import { STATS } from "./data"
import { CountUp } from "./count-up"
import { SectionHeading } from "./section-heading"

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="Building communities & shipping onchain"
          description="From Discord moderation to running validator nodes — five years deep in the Solana ecosystem."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 glass rounded-2xl p-6 sm:p-8"
          >
            <p className="text-lg leading-relaxed text-foreground/90">
              I&apos;m <span className="text-gradient-sol font-semibold">0xAgia</span>,
              a web3 builder with five years of hands-on experience across
              <span className="text-foreground font-medium"> Solana, Ethereum, Base, and Sui</span>.
              My work sits at the intersection of{" "}
              <span className="text-foreground">community</span>,{" "}
              <span className="text-foreground/80">code</span>, and{" "}
              <span className="text-foreground/70">onchain data</span>.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              I started as a community moderator for early Solana NFT projects —
              DeGods, Solabrador, NFT Cets, and NFT Rogues — keeping chats
              healthy, supporting members, and coordinating with product teams.
              Over time that grew into ambassador work, fullstack development,
              onchain analytics with Dune, digital art creation on Drip.haus,
              validator infrastructure for Succinct, and active DAO participation
              across three collectives.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              These days I&apos;m focused on shipping{" "}
              <span className="text-foreground font-medium">onchain apps on Base</span>,{" "}
              <span className="text-foreground font-medium">vibe coding</span>{" "}
              small web3 tools with AI-native workflows, building{" "}
              <span className="text-foreground font-medium">autonomous AI
              agents</span> for community and data ops,{" "}
              <span className="text-foreground font-medium">airdrop hunting</span>{" "}
              across SUI & ETH ecosystems,{" "}
              <span className="text-foreground font-medium">creating digital art</span>{" "}
              on Drip.haus, and contributing to{" "}
              <span className="text-foreground font-medium">Ikuzo, Whaam & Stresscapitals DAOs</span>.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Multi-chain",
                "Community-first",
                "AI-augmented",
                "Airdrop hunter",
                "Onchain creator",
                "DAO contributor",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-primary/10 border border-primary/20 px-2.5 py-1 text-xs font-medium text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: "easeOut",
                }}
                className="glass rounded-2xl p-5 flex flex-col justify-between min-h-[140px]"
              >
                <div className="flex items-start justify-between">
                  <stat.icon className="h-5 w-5 text-primary" />
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {`0${i + 1}`}
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-foreground">
                    <CountUp to={stat.value} />
                    <span className="text-gradient-sol">{stat.suffix}</span>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
