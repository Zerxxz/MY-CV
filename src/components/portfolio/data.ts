import type { LucideIcon } from "lucide-react";
import {
  ShieldCheck,
  Sparkles,
  Code2,
  LineChart,
  MessageSquare,
  Bot,
  Wand2,
  Database,
  Globe,
  Send,
  Twitter,
  Github,
  Newspaper,
  Rocket,
  Server,
  Boxes,
  Cpu,
  Compass,
  Layers,
  Users,
  Palette,
} from "lucide-react";

export type Role = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  accent: "primary" | "accent" | "muted" | "light";
};

export const ROLES: Role[] = [
  {
    id: "moderator",
    title: "Community Moderator",
    tagline: "Keep the vibe clean & constructive",
    description:
      "Managing Discord, Telegram, and X communities for Solana NFT & DeFi projects — reviewing reports, resolving conflicts, and fostering welcoming environments that align with brand values.",
    icon: ShieldCheck,
    accent: "primary",
  },
  {
    id: "ambassador",
    title: "Project Ambassador",
    tagline: "Bridge the team and the community",
    description:
      "Representing projects across ecosystems, hosting AMAs, onboarding new members, and amplifying launches. Connecting devs with holders through authentic content.",
    icon: Sparkles,
    accent: "muted",
  },
  {
    id: "fullstack",
    title: "Fullstack Developer",
    tagline: "JS · TS · Move · HTML · CSS",
    description:
      "Building web apps and onchain tooling. Vibe coding with AI-native workflows — shipping fast on Next.js, Vercel, and Solana-compatible chains.",
    icon: Code2,
    accent: "light",
  },
  {
    id: "analyst",
    title: "Onchain Data Analyst",
    tagline: "Turning wallets into stories",
    description:
      "Querying and visualizing Solana onchain data with Dune and custom pipelines. Tracking whale flows, mints, volume, and ecosystem health to inform community and product decisions.",
    icon: LineChart,
    accent: "accent",
  },
];

export type Skill = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const SKILLS: Skill[] = [
  {
    title: "Community Handling",
    description:
      "Moderation, conflict resolution, growth campaigns, AMA hosting, ambassador programs.",
    icon: MessageSquare,
  },
  {
    title: "Data Analyst Tooling",
    description:
      "Dune queries, dashboards, wallet clustering, volume / holder analytics on Solana.",
    icon: Database,
  },
  {
    title: "Airdrop Hunter",
    description:
      "Tracking testnets, farming retroactive drops, sybil-safe wallet management across SUI, SOL, BASE, and ETH ecosystems.",
    icon: Compass,
  },
  {
    title: "Vibe Coding",
    description:
      "Shipping fast with AI-assisted development — prompt → spec → deploy loops.",
    icon: Wand2,
  },
  {
    title: "Digital Art",
    description:
      "Minting and curating onchain art on Drip.haus — creating drops, exploring generative styles, and engaging with the Solana creator community.",
    icon: Palette,
  },
  {
    title: "AI Tools & AI Agents",
    description:
      "Autonomous agents for community ops, data summaries, and onchain monitoring.",
    icon: Bot,
  },
];

export type DevSkill = { name: string; level: number; color: string };

export const DEV_SKILLS: DevSkill[] = [
  { name: "JavaScript", level: 90, color: "oklch(0.15 0 0)" },
  { name: "TypeScript", level: 85, color: "oklch(0.25 0 0)" },
  { name: "HTML", level: 95, color: "oklch(0.35 0 0)" },
  { name: "CSS", level: 88, color: "oklch(0.45 0 0)" },
  { name: "Move", level: 70, color: "oklch(0.55 0 0)" },
];

export type ExperienceItem = {
  year: string;
  role: string;
  project: string;
  chain: string;
  type: "Moderator" | "Ambassador" | "Validator" | "Creator";
  points: string[];
  accent: "primary" | "accent" | "muted" | "light";
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    year: "2021",
    role: "Ambassador",
    project: "DeGods",
    chain: "Solana",
    type: "Ambassador",
    points: [
      "Represented one of Solana's most iconic NFT collections during its early growth phase.",
      "Actively engaged with holders, onboarded new community members, and amplified project narrative across X and Discord.",
      "Bridged the team with international audiences, supporting brand awareness and organic growth.",
    ],
    accent: "muted",
  },
  {
    year: "2022",
    role: "Moderator",
    project: "Solabrador",
    chain: "Solana",
    type: "Moderator",
    points: [
      "Managed community moderation, reviewed reports, and resolved issues thoughtfully and efficiently.",
      "Engaged actively in community discussions, fostering a welcoming environment and addressing member inquiries.",
      "Coordinated with sales and product development teams to ensure moderation supported partnership and brand objectives.",
    ],
    accent: "primary",
  },
  {
    year: "2023",
    role: "Moderator",
    project: "NFT Cets",
    chain: "Solana",
    type: "Moderator",
    points: [
      "Moderated a growing community with care, ensuring content remained aligned with brand values.",
      "Maintained consistent, thoughtful participation across daily community conversations.",
      "Helped enforce community guidelines while keeping engagement high and friendly.",
    ],
    accent: "light",
  },
  {
    year: "2024",
    role: "Moderator",
    project: "NFT Rogues",
    chain: "Solana",
    type: "Moderator",
    points: [
      "Moderated a growing community with care, ensuring content remained aligned with brand values.",
      "Engaged with members through chat discussions, fostering a positive and supportive community environment.",
      "Maintained consistent, thoughtful participation across daily community conversations.",
    ],
    accent: "accent",
  },
  {
    year: "2024",
    role: "Creator",
    project: "Drip.haus",
    chain: "Solana",
    type: "Creator",
    points: [
      "Creating and minting onchain art on Drip.haus — participating in the Solana creator economy as an active artist.",
      "Shipping drops, exploring generative styles, and engaging with collectors and fellow creators.",
      "Studying onchain distribution mechanics and using the platform to learn how creative work reaches audiences on Solana.",
    ],
    accent: "primary",
  },
  {
    year: "2025",
    role: "Node Validator",
    project: "Succinct",
    chain: "Multi-chain",
    type: "Validator",
    points: [
      "Running infrastructure for Succinct's proof system — keeping nodes healthy, synced, and performant.",
      "Monitoring uptime, reward distribution, and protocol upgrades.",
      "Contributing to decentralization of zero-knowledge proof infrastructure.",
    ],
    accent: "muted",
  },
];

export type CurrentWork = {
  title: string;
  description: string;
  icon: LucideIcon;
  status: string;
};

export const CURRENT_WORK: CurrentWork[] = [
  {
    title: "Node Validator",
    description: "Operating infrastructure for Succinct — uptime, syncing, and rewards monitoring.",
    icon: Server,
    status: "Live",
  },
  {
    title: "Onchain Analyst",
    description: "Building dashboards on Dune for Solana ecosystem flows, whales, and mints.",
    icon: LineChart,
    status: "Daily",
  },
  {
    title: "Builder on Base",
    description: "Shipping onchain apps on Base L2 — contracts, frontends, and integrations.",
    icon: Boxes,
    status: "Building",
  },
  {
    title: "Vibe Coding",
    description: "Shipping small web3 tools with AI-native workflows — prompt, spec, deploy.",
    icon: Rocket,
    status: "Always",
  },
  {
    title: "AI Agent Builder",
    description: "Designing autonomous agents for community ops and onchain monitoring.",
    icon: Bot,
    status: "R&D",
  },
];

export type Tool = {
  name: string;
  description: string;
  icon: LucideIcon;
  category: "Social" | "Dev" | "Data" | "Design";
};

export const TOOLS: Tool[] = [
  { name: "X (Twitter)", description: "Alpha broadcasts, community engagement", icon: Twitter, category: "Social" },
  { name: "Discord", description: "Community moderation & member support", icon: MessageSquare, category: "Social" },
  { name: "Telegram", description: "Announcements & group management", icon: Send, category: "Social" },
  { name: "GLM Code", description: "AI-assisted development workflow", icon: Cpu, category: "Dev" },
  { name: "Notion", description: "Docs, SOPs, ambassador playbooks", icon: Newspaper, category: "Dev" },
  { name: "Vercel", description: "Edge deploys for web3 frontends", icon: Boxes, category: "Dev" },
  { name: "Canva", description: "Visual assets for community content", icon: Sparkles, category: "Design" },
  { name: "Autonomous AI Agent", description: "Custom agents for ops automation", icon: Bot, category: "Dev" },
  { name: "Dune", description: "Onchain SQL dashboards & queries", icon: Database, category: "Data" },
];

export type Chain = {
  name: string;
  ticker: string;
  logoKey: "solana" | "ethereum" | "base" | "sui";
  role: string;
  description: string;
};

export const CHAINS: Chain[] = [
  {
    name: "Solana",
    ticker: "SOL",
    logoKey: "solana",
    role: "Primary ecosystem",
    description:
      "Main arena for moderation, ambassador work, NFT communities, and onchain analytics. Where I spend most of my web3 time.",
  },
  {
    name: "Ethereum",
    ticker: "ETH",
    logoKey: "ethereum",
    role: "Foundational layer",
    description:
      "Background in ETH mainnet — airdrop hunting, DAO participation, and tracking L1 narrative & flows.",
  },
  {
    name: "Base",
    ticker: "BASE",
    logoKey: "base",
    role: "Active builder",
    description:
      "Currently shipping onchain apps on Base L2 — contracts, frontends, and integrations on Coinbase's chain.",
  },
  {
    name: "Sui",
    ticker: "SUI",
    logoKey: "sui",
    role: "Airdrop hunter",
    description:
      "Testnet farming and ecosystem tracking on Sui — watching DeFi, gaming, and infra launches for retroactive drops.",
  },
];

export type Dao = {
  name: string;
  description: string;
  role: string;
  icon: LucideIcon;
  accent: "primary" | "accent" | "muted" | "light";
};

export const DAOS: Dao[] = [
  {
    name: "Ikuzo DAO",
    description:
      "Indonesian-focused web3 collective — community building, education, and onboarding new builders into the Solana & broader web3 ecosystem.",
    role: "Member & contributor",
    icon: Users,
    accent: "primary",
  },
  {
    name: "Whaam DAO",
    description:
      "Creator-economy DAO supporting artists and builders across NFT and onchain art communities. Active in governance and curation.",
    role: "Active member",
    icon: Sparkles,
    accent: "muted",
  },
  {
    name: "Stresscapitals DAO",
    description:
      "DeFi-flavored DAO with a degenerate-but-disciplined approach to onchain capital. Tracking yields, governance proposals, and treasury moves.",
    role: "Member",
    icon: Layers,
    accent: "light",
  },
];

export const STATS = [
  { label: "Years in Web3", value: 5, suffix: "+", icon: Globe },
  { label: "Communities Moderated", value: 4, suffix: "", icon: ShieldCheck },
  { label: "Chains Active", value: 4, suffix: "", icon: Boxes },
  { label: "DAOs Member", value: 3, suffix: "", icon: Users },
];

export const LANGUAGES = [
  { name: "Bahasa Indonesia", level: "Native", percent: 100 },
  { name: "English", level: "Medium", percent: 65 },
  { name: "日本語 (Japanese)", level: "JLPT N4", percent: 35 },
];

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  handle: string;
};

export const SOCIALS: SocialLink[] = [
  { label: "X / Twitter", href: "https://x.com/0xBojeng", icon: Twitter, handle: "@0xBojeng" },
  { label: "Telegram", href: "https://t.me/nugraha02", icon: Send, handle: "@nugraha02" },
  { label: "GitHub", href: "https://github.com/Zerxxz", icon: Github, handle: "Zerxxz" },
];

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#roles", label: "Roles" },
  { href: "#skills", label: "Skills" },
  { href: "#chains", label: "Chains" },
  { href: "#experience", label: "Experience" },
  { href: "#daos", label: "DAOs" },
  { href: "#now", label: "Now" },
  { href: "#tools", label: "Tools" },
  { href: "#contact", label: "Contact" },
];
