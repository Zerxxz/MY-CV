import { Navbar } from "@/components/portfolio/navbar"
import { Hero } from "@/components/portfolio/hero"
import { About } from "@/components/portfolio/about"
import { Roles, Skills } from "@/components/portfolio/skills"
import { Chains, Daos } from "@/components/portfolio/ecosystems"
import { Experience } from "@/components/portfolio/experience"
import { CurrentWork, Tools } from "@/components/portfolio/current-work"
import { Footer } from "@/components/portfolio/footer"

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Roles />
        <Skills />
        <Chains />
        <Experience />
        <Daos />
        <CurrentWork />
        <Tools />
      </main>
      <Footer />
    </div>
  )
}
