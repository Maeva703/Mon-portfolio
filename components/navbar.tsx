"use client"

import { useState, useEffect } from "react"
import { useLanguage } from "@/contexts/language-context"
import { Globe, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50
      setIsScrolled(scrolled)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const scrollToSection = (id: string) => {
    if (pathname !== "/") {
      window.location.href = `/#${id}`
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  const toggleLanguage = () => {
    setLanguage(language === "fr" ? "en" : "fr")
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 outline-none ${isScrolled ? "px-4 py-2" : "py-4"}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-500 ${
          isScrolled
            ? "glass rounded-2xl px-6 py-3 border border-[#E8C5C0]/40"
            : "px-4 sm:px-6 py-2 border border-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="text-lg sm:text-xl font-bold font-serif text-primary md:flex-1 tracking-wider">
            Maeva Konan
          </Link>

          <div className="hidden md:flex items-center space-x-8 mr-6">
            <button
              onClick={() => scrollToSection("home")}
              className="nav-item text-foreground/80 hover:text-primary transition-colors relative"
              aria-label="Navigate to home section"
            >
              {t("nav.home")}
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="nav-item text-foreground/80 hover:text-primary transition-colors relative"
              aria-label="Navigate to about section"
            >
              {t("nav.about")}
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="nav-item text-foreground/80 hover:text-primary transition-colors relative"
              aria-label="Navigate to portfolio section"
            >
              {t("nav.portfolio")}
            </button>
            <button
              onClick={() => scrollToSection("talks")}
              className="nav-item text-foreground/80 hover:text-primary transition-colors relative"
              aria-label="Navigate to talks section"
            >
              {t("nav.talks")}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="nav-item text-foreground/80 hover:text-primary transition-colors relative"
              aria-label="Navigate to contact section"
            >
              {t("nav.contact")}
            </button>
          </div>

          <div className="hidden md:flex items-center">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 text-foreground/80 hover:text-primary transition-colors glass px-3 py-2 rounded-lg"
              aria-label={`Switch to ${language === "fr" ? "English" : "French"} language`}
            >
              <Globe size={16} className="text-accent" />
              <span className="text-sm font-medium">{language === "fr" ? "EN" : "FR"}</span>
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 text-foreground/80 hover:text-primary transition-colors glass px-2 py-1 rounded-lg ml-2"
              aria-label={`Switch to ${language === "fr" ? "English" : "French"} language`}
            >
              <Globe size={14} className="text-accent" />
              <span className="text-xs font-medium">{language === "fr" ? "EN" : "FR"}</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground/80 hover:text-primary transition-colors glass p-2 rounded-lg border border-[#E8C5C0]/40"
              aria-label={isMobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 glass rounded-lg p-4" role="menu">
            <div className="flex flex-col space-y-4 text-center">
              <button
                onClick={() => scrollToSection("home")}
                className="text-foreground hover:text-primary transition-colors py-2 font-medium"
                role="menuitem"
                aria-label="Navigate to home section"
              >
                {t("nav.home")}
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-foreground hover:text-primary transition-colors py-2 font-medium"
                role="menuitem"
                aria-label="Navigate to about section"
              >
                {t("nav.about")}
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-foreground hover:text-primary transition-colors py-2 font-medium"
                role="menuitem"
                aria-label="Navigate to portfolio section"
              >
                {t("nav.portfolio")}
              </button>
              <button
                onClick={() => scrollToSection("talks")}
                className="text-foreground hover:text-primary transition-colors py-2 font-medium"
                role="menuitem"
                aria-label="Navigate to talks section"
              >
                {t("nav.talks")}
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-foreground hover:text-primary transition-colors py-2 font-medium"
                role="menuitem"
                aria-label="Navigate to contact section"
              >
                {t("nav.contact")}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
