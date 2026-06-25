import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/portfolio/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jetMono = JetBrains_Mono({
  variable: "--font-jet-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "0xAgia — Web3 Builder · Moderator · Onchain Analyst",
  description:
    "Portfolio of 0xAgia — 5 years building in web3. Moderator, ambassador, fullstack dev, onchain data analyst. Growing on Solana.",
  keywords: [
    "0xAgia",
    "web3",
    "Solana",
    "moderator",
    "ambassador",
    "fullstack dev",
    "onchain analyst",
    "AI agents",
    "vibe coding",
  ],
  authors: [{ name: "0xAgia" }],
  openGraph: {
    title: "0xAgia — Web3 Builder",
    description:
      "5 years in web3. Moderator, ambassador, fullstack dev, onchain data analyst.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "0xAgia — Web3 Builder",
    description:
      "5 years in web3. Moderator, ambassador, fullstack dev, onchain data analyst.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${jetMono.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
