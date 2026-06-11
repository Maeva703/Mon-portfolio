"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { MessageCircle, Briefcase, GraduationCap, Award } from "lucide-react"

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  const renderBio = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g)
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="text-[#3B2E40] font-semibold">
            {part.slice(2, -2)}
          </strong>
        )
      }
      return <span key={index}>{part}</span>
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    const element = document.getElementById("about")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-24 relative bg-[#FFEDDC] scroll-mt-24">
      <div className="absolute inset-0 bg-gradient-to-b from-[#FEF4EA] to-[#FFEDDC]"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Profile Image */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative group w-[280px] h-[360px] sm:w-[320px] sm:h-[420px] lg:w-[420px] lg:h-[560px]">
                {/* Glowing behind-glow using OpinionWay mauve */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#8A5082] to-[#FFEDDC] rounded-3xl opacity-35 blur-xl group-hover:opacity-55 transition-opacity duration-500"></div>
                <div className="absolute inset-0 rounded-3xl overflow-hidden transition-all duration-300">
                  <Image
                    src="/images/maeva_3.jpg"
                    alt="Maeva Yasmine Konan - Academic graduation photo"
                    fill
                    sizes="(max-width: 768px) 280px, (max-width: 1024px) 320px, 420px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FEF4EA]/40 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="space-y-6 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-[#3B2E40]">
                {t("about.title")}
              </h2>

              <div className="space-y-4 text-foreground/80 leading-relaxed text-sm sm:text-base font-light">
                <p>{renderBio(t("about.bio1"))}</p>
                <p>{renderBio(t("about.bio2"))}</p>
                <p>{renderBio(t("about.bio3"))}</p>
              </div>

              {/* Badges of Institutions - OpinionWay SSA color highlights */}
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 mt-8">
                <div className="glass rounded-xl px-4 py-2.5 text-xs font-medium text-foreground/90 flex items-center border border-[#E9E3DD] bg-white/95">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#8A5082] mr-2" />
                  AGITEL-FORMATION (Master's)
                </div>
                <div className="glass rounded-xl px-4 py-2.5 text-xs font-medium text-foreground/90 flex items-center border border-[#E9E3DD] bg-white/95">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#CB2F58] mr-2" />
                  OpinionWay SSA
                </div>
                <div className="glass rounded-xl px-4 py-2.5 text-xs font-medium text-foreground/90 flex items-center border border-[#E9E3DD] bg-white/95">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#3B2E40] mr-2" />
                  GDSC Lead & WTM Cloud
                </div>
                <div className="glass rounded-xl px-4 py-2.5 text-xs font-medium text-foreground/90 flex items-center border border-[#E9E3DD] bg-white/95">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#8A5082] mr-2" />
                  Toastmasters International
                </div>
              </div>

              <div className="flex justify-center lg:justify-start">
                <Button
                  className="glass glass-hover border border-[#E9E3DD] hover:border-[#8A5082]/40 text-[#3B2E40] font-semibold px-8 py-4 mt-8 group transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#8A5082]/10 bg-white/90"
                  onClick={() =>
                    window.open("/CV_Maeva_Yasmine_KONAN.pdf", "_blank")
                  }
                >
                  <MessageCircle className="w-5 h-5 mr-2 text-[#CB2F58] group-hover:rotate-12 transition-transform duration-300" />
                  {t("about.cta")}
                </Button>
              </div>
            </div>
          </div>

          {/* Timeline / Experience Journey */}
          <div className="mt-24">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-serif font-bold text-[#3B2E40]">{t("about.timeline.title")}</h3>
              <div className="w-16 h-1 bg-[#CB2F58] mx-auto mt-3 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* OpinionWay */}
              <div className="glass p-6 rounded-2xl border border-[#E9E3DD] bg-white/90 space-y-4 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-[#CB2F58]/10 text-[#CB2F58] rounded-xl">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-[#CB2F58] bg-[#CB2F58]/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      2025 - 2026
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#3B2E40] leading-snug">{t("about.timeline.opw.role")}</h4>
                    <p className="text-xs text-[#8A5082] font-semibold mt-1">{t("about.timeline.opw.company")}</p>
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed font-light">
                    {t("about.timeline.opw.desc")}
                  </p>
                </div>
              </div>

              {/* GDSC Lead */}
              <div className="glass p-6 rounded-2xl border border-[#E9E3DD] bg-white/90 space-y-4 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-[#8A5082]/10 text-[#8A5082] rounded-xl">
                      <Award className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-[#8A5082] bg-[#8A5082]/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      2023 - 2024
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#3B2E40] leading-snug">{t("about.timeline.gdsc.role")}</h4>
                    <p className="text-xs text-[#8A5082] font-semibold mt-1">{t("about.timeline.gdsc.company")}</p>
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed font-light">
                    {t("about.timeline.gdsc.desc")}
                  </p>
                </div>
              </div>

              {/* DJOGANA Stage */}
              <div className="glass p-6 rounded-2xl border border-[#E9E3DD] bg-white/90 space-y-4 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-[#3B2E40]/10 text-[#3B2E40] rounded-xl">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-[#3B2E40] bg-[#3B2E40]/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      2021
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#3B2E40] leading-snug">{t("about.timeline.windev.role")}</h4>
                    <p className="text-xs text-[#8A5082] font-semibold mt-1">{t("about.timeline.windev.company")}</p>
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed font-light">
                    {t("about.timeline.windev.desc")}
                  </p>
                </div>
              </div>

              {/* Education AGITEL */}
              <div className="glass p-6 rounded-2xl border border-[#E9E3DD] bg-white/90 space-y-4 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-[#CB2F58]/10 text-[#CB2F58] rounded-xl">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-[#CB2F58] bg-[#CB2F58]/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      2019 - 2024
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#3B2E40] leading-snug">{t("about.timeline.edu.role")}</h4>
                    <p className="text-xs text-[#8A5082] font-semibold mt-1">{t("about.timeline.edu.company")}</p>
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed font-light">
                    {t("about.timeline.edu.desc")}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
