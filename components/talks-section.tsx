"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"
import { Mail, MapPin, Code, Megaphone, Check } from "lucide-react"
import Image from "next/image"

export default function TalksSection() {
  const { t, language } = useLanguage()

  const renderTextWithBold = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g)
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="text-[#3B2E40] font-semibold">
            {part.slice(2, -2)}
          </strong>
        )
      }
      return part
    })
  }

  const eventsGDSC = [
    language === "fr" 
      ? "Organisation de Hackathons Étudiants (AGITEL)"
      : "Organizing Student Hackathons (AGITEL)",
    language === "fr" 
      ? "Ateliers pratiques sur les technologies Google (GCP, Firebase)"
      : "Practical workshops on Google Technologies (GCP, Firebase)",
    language === "fr" 
      ? "Conférences d'initiation au développement web et mobile"
      : "Web & Mobile development introductory seminars",
    language === "fr" 
      ? "Session d'idéation pour projets à impact communautaire"
      : "Ideation sessions for local community-impact projects"
  ]

  const eventsWTM = [
    language === "fr" 
      ? "Ateliers pratiques d'analyse de données & BI au féminin"
      : "Practical Data Analysis & BI workshops for women",
    language === "fr" 
      ? "Conférences WTM & GDG Cloud Abidjan (Core Team)"
      : "WTM & GDG Cloud Abidjan Tech Conferences (Core Team)",
    language === "fr" 
      ? "Sessions d'art oratoire et leadership avec Toastmasters"
      : "Public speaking and leadership sessions with Toastmasters",
    language === "fr" 
      ? "Mentorat de jeunes étudiantes en informatique"
      : "Mentoring young female computer science students"
  ]

  return (
    <section id="talks" className="py-24 relative overflow-hidden bg-[#FEF4EA] scroll-mt-24">
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFEDDC] to-[#FEF4EA]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-[#3B2E40]">
            {t("talks.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Community Info */}
          <div className="lg:col-span-1">
            <Card className="glass p-6 hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-[#8A5082]/10 group h-full flex flex-col justify-between border-[#E9E3DD] bg-white/95">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src="/images/maeva_1.jpg"
                      alt="Maeva Yasmine Konan - Community Leader"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <Megaphone className="w-6 h-6 text-[#CB2F58]" />
                    <h4 className="text-sm font-semibold text-[#3B2E40] mt-1 font-serif">Maeva Yasmine Konan</h4>
                  </div>
                </div>
                <p className="text-foreground/80 leading-relaxed mb-6 group-hover:text-foreground/95 transition-colors duration-300 text-sm sm:text-base font-light">
                  {renderTextWithBold(t("talks.description"))}
                </p>
              </div>

              <Button 
                onClick={() => window.open("mailto:kmaevayasmine@gmail.com")}
                className="w-full glass glass-hover border border-[#E9E3DD] hover:border-[#8A5082]/50 text-primary font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#8A5082]/10 bg-white/90"
              >
                <Mail className="w-5 h-5 mr-2 text-[#CB2F58] transition-transform duration-300 group-hover/btn:rotate-12 group-hover/btn:text-[#CB2F58]" />
                {t("talks.cta")}
              </Button>
            </Card>
          </div>

          {/* GDSC Section */}
          <div className="lg:col-span-1">
            <Card className="glass p-8 hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-[#8A5082]/10 group h-full border-[#E9E3DD] bg-white/95">
              <div className="flex items-center justify-center mb-6">
                <Code className="w-6 h-6 mr-2 text-[#8A5082]" />
                <h3 className="text-2xl font-serif font-bold text-center text-[#3B2E40] group-hover:text-[#8A5082] transition-colors duration-300">
                  GDSC Abidjan Lead
                </h3>
              </div>
              <div className="space-y-4">
                {eventsGDSC.map((talk, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-2 text-foreground/85 hover:text-primary hover:translate-x-2 transition-all duration-300"
                  >
                    <Check className="w-4 h-4 mt-1 text-[#CB2F58] shrink-0" />
                    <span className="text-sm font-light hover:text-[#CB2F58] transition-colors duration-200">{talk}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* WTM & Toastmasters Section */}
          <div className="lg:col-span-1">
            <Card className="glass p-8 hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-[#8A5082]/10 group h-full border-[#E9E3DD] bg-white/95">
              <div className="flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 mr-2 text-[#CB2F58]" />
                <h3 className="text-2xl font-serif font-bold text-center text-[#3B2E40] group-hover:text-[#8A5082] transition-colors duration-300">
                  WTM & Toastmasters
                </h3>
              </div>
              <div className="space-y-4">
                {eventsWTM.map((talk, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-2 text-foreground/85 hover:text-primary hover:translate-x-2 transition-all duration-300"
                  >
                    <Check className="w-4 h-4 mt-1 text-[#CB2F58] shrink-0" />
                    <span className="text-sm font-light hover:text-[#CB2F58] transition-colors duration-200">{talk}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
