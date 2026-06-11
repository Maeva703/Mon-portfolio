import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import PortfolioSection from "@/components/portfolio-section"
import TalksSection from "@/components/talks-section"
import Footer from "@/components/footer"
import ScrollFadeWrapper from "@/components/scroll-fade-wrapper"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased selection:bg-pink-100 selection:text-[#381216]">
      <Navbar />

      <ScrollFadeWrapper delay={100}>
        <HeroSection />
      </ScrollFadeWrapper>

      <ScrollFadeWrapper delay={200}>
        <AboutSection />
      </ScrollFadeWrapper>

      <ScrollFadeWrapper delay={300}>
        <PortfolioSection />
      </ScrollFadeWrapper>

      <ScrollFadeWrapper delay={400}>
        <TalksSection />
      </ScrollFadeWrapper>

      <ScrollFadeWrapper delay={500}>
        <Footer />
      </ScrollFadeWrapper>
    </main>
  )
}

