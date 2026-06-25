---
Task ID: portfolio-0xAgia
Agent: Super Z (main)
Task: Build a web3 portfolio website for 0xAgia with the user-provided data (5 years web3 experience, moderator/ambassador/fullstack dev/onchain analyst, Solana-focused, projects: DeGods 2021, Solabrador 2022, NFT Cets 2023, NFT Rogues 2024, Succinct validator 2025, plus tools and languages).

Work Log:
- Initialized fullstack dev environment via curl init script.
- Replaced globals.css with a custom dark web3 palette (Solana-inspired green #14F195 + purple #9945FF on deep navy), glassmorphism utilities, animated grid background, custom scrollbar, gradient text helpers.
- Updated layout.tsx: dark theme forced, added JetBrains Mono, added ThemeProvider (next-themes), updated metadata to "0xAgia — Web3 Builder · Moderator · Onchain Analyst".
- Created src/components/portfolio/ with:
  - data.ts (centralized data: ROLES, SKILLS, DEV_SKILLS, EXPERIENCES, CURRENT_WORK, TOOLS, STATS, LANGUAGES, SOCIALS, NAV_LINKS).
  - theme-provider.tsx
  - navbar.tsx (sticky, glass on scroll, scroll-spy active section, mobile hamburger with AnimatePresence).
  - hero.tsx (animated gradient orbs, rotating concentric rings, orbiting role chips, social links).
  - about.tsx (bio + 4 stat cards with CountUp animation).
  - count-up.tsx (IntersectionObserver-triggered count up).
  - section-heading.tsx (reusable eyebrow + title + description).
  - skills.tsx (Roles section: 4 role cards; Skills section: 4 skill cards + dev stack with animated progress bars + language chips).
  - experience.tsx (vertical timeline: 5 experiences from 2021 DeGods → 2025 Succinct, color-coded by accent).
  - current-work.tsx (Currently Building: 4 cards; Tools: 9 tool cards categorized Social/Dev/Data/Design).
  - footer.tsx (Contact CTA card with socials + language progress bars + bottom nav + copyright).
- Assembled all in src/app/page.tsx with a min-h-screen flex-col wrapper so the footer sticks to bottom.
- Added allowedDevOrigins to next.config.ts to silence cross-origin preview warning.
- Ran `bun run lint` — clean, no errors.
- Verified with agent-browser: page loads 200, no console errors, all 15+ section headings render, smooth-scroll works, mobile viewport (390x844) shows hamburger menu that opens correctly, desktop viewport (1440x900) renders full layout.

Stage Summary:
- Deliverable: a single-page dark-themed web3 portfolio at / (Next.js 16 App Router, TypeScript, Tailwind 4, shadcn/ui, Framer Motion, next-themes).
- All 5 experiences, 4 roles, 4 skill clusters, 5 dev skills, 9 tools, 2 languages, and 3 socials are populated from the user's data.
- Verified runnable in browser — no runtime or hydration errors.
- Files: src/app/{page,layout,globals.css}.tsx, src/components/portfolio/*.tsx (10 files).
