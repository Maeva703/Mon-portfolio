"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { Mail } from "lucide-react"

export default function Footer() {
  const { t } = useLanguage()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer id="contact" className="py-24 relative bg-[#3B2E40] text-[#FEF4EA] scroll-mt-24">
      {/* Editorial background frame */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#2d2231] to-[#3B2E40] opacity-50"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16 text-center md:text-left">
          
          {/* Portfolio */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6 text-[#FFEDDC] tracking-wide">{t("footer.portfolio")}</h3>
            <div className="space-y-3">
              <div
                className="text-[#FEF4EA]/85 hover:text-[#FFEDDC] transition-colors cursor-pointer font-light text-sm tracking-wide"
                onClick={() => scrollToSection("portfolio")}
              >
                {t("footer.portfolio.design")}
              </div>
            </div>
          </div>

          {/* About Me */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6 text-[#FFEDDC] tracking-wide">{t("footer.about")}</h3>
            <div className="space-y-3">
              <div
                className="text-[#FEF4EA]/85 hover:text-[#FFEDDC] transition-colors cursor-pointer font-light text-sm tracking-wide"
                onClick={() => scrollToSection("about")}
              >
                {t("footer.about.bio")}
              </div>
              <div
                className="text-[#FEF4EA]/85 hover:text-[#FFEDDC] transition-colors cursor-pointer font-light text-sm tracking-wide"
                onClick={() => scrollToSection("talks")}
              >
                {t("footer.about.talks")}
              </div>
            </div>
          </div>

          {/* Let's Connect */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6 text-[#FFEDDC] tracking-wide">{t("footer.connect")}</h3>
            <p className="text-[#FEF4EA]/85 mb-4 font-light text-sm leading-relaxed">
              {t("footer.connect.project")}
            </p>
            <p className="text-[#FFEDDC] font-semibold mb-6 tracking-wider text-base">kmaevayasmine@gmail.com</p>

            <div className="mb-6">
              <Button
                className="bg-[#8A5082] hover:bg-[#8A5082]/90 border border-[#8A5082] text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#8A5082]/20"
                onClick={() =>
                  window.open("mailto:kmaevayasmine@gmail.com", "_blank")
                }
              >
                <Mail className="w-4 h-4 mr-2 text-[#FFEDDC] group-hover:rotate-12 transition-transform duration-300" />
                {t("footer.connect.touch")}
              </Button>
            </div>

            <div className="flex space-x-4 justify-center md:justify-start">
              <Button
                size="icon"
                className="bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors"
                onClick={() => window.open("https://www.linkedin.com/in/ma%C3%A9va-yasmine-konan/", "_blank")}
              >
                <Image src="/icons/linkedin.svg" alt="LinkedIn" width={20} height={20} className="w-5 h-5 invert opacity-80" />
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex justify-center items-center pt-8 border-t border-white/5">
          <div className="text-[#FEF4EA]/60 text-xs font-light tracking-widest">
            {t("footer.made")} <span className="font-bold text-[#FFEDDC] font-serif">MAEVA YASMINE KONAN</span> © 2026
          </div>
        </div>
      </div>
    </footer>
  )
}
