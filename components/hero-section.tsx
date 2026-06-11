"use client"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { ChevronDown, BarChart3, Binary, Database, LineChart, Bot, FileSpreadsheet, Code2, Users, FileText, Send } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function HeroSection() {
  const { t, language } = useLanguage()

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="min-h-[85vh] relative flex items-center justify-center overflow-hidden pt-28 pb-10 md:pt-32 md:pb-12 bg-[#FEF4EA]">
      {/* OpinionWay-styled subtle background glow (Eggplant violet & crimson red) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-gradient-to-br from-[#8A5082]/15 to-[#FEF4EA] rounded-full blur-[130px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-gradient-to-tr from-[#FEF4EA] to-[#CB2F58]/10 rounded-full blur-[130px]" style={{ animationDelay: "4s" }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col justify-between min-h-[65vh] md:min-h-0 md:gap-12">
        
        {/* Main Editorial Asymmetrical Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Slogan & Personal Statement */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 glass px-3 py-1.5 rounded-full border border-[#E9E3DD] bg-white/70">
              <span className="w-2 h-2 rounded-full bg-[#CB2F58] animate-ping"></span>
              <span className="text-xs font-semibold text-[#8A5082] uppercase tracking-wider">
                {language === "fr" ? "Disponible pour opportunités" : "Available for opportunities"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-[#3B2E40] leading-[1.15] tracking-tight">
              {language === "fr" ? (
                <>
                  Valoriser la donnée, <br />
                  <span className="italic font-light text-[#CB2F58]">éclairer les décisions.</span>
                </>
              ) : (
                <>
                  Valuing the data, <br />
                  <span className="italic font-light text-[#CB2F58]">shaping the decisions.</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-foreground/85 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
              {language === "fr" 
                ? "Je suis Maeva Yasmine Konan, Analyste de Données & Spécialiste Business Intelligence. Je traduis les enquêtes et les verbatims clients en indicateurs décisionnels."
                : "I am Maeva Yasmine Konan, Data Analyst & BI Specialist. I translate surveys and client verbatims into actionable decision-making metrics."
              }
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="/CV_Maeva_Yasmine_KONAN.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#3B2E40] hover:bg-[#3B2E40]/90 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#3B2E40]/20 flex items-center gap-2 text-sm"
              >
                <FileText className="w-4 h-4 text-[#FFEDDC]" />
                <span>{language === "fr" ? "Télécharger mon CV" : "Download Resume"}</span>
              </a>
              <button
                onClick={scrollToContact}
                className="glass glass-hover border border-[#E9E3DD] text-[#3B2E40] font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 text-sm bg-white/50"
              >
                <Send className="w-4 h-4 text-[#CB2F58]" />
                <span>{language === "fr" ? "Me contacter" : "Get in Touch"}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[290px] h-[370px] sm:w-[340px] sm:h-[440px] md:w-[380px] md:h-[490px]">
              
              {/* Decorative subtle behind-glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#8A5082] to-[#FFEDDC] rounded-3xl opacity-20 blur-2xl"></div>

              {/* Main Styled Photo Container with OpinionWay border styling */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden group">
                <Image
                  src="/images/maeva_2.jpg"
                  alt="Maeva Yasmine Konan - Business Intelligence & Data Analyst"
                  fill
                  priority
                  sizes="(max-width: 768px) 290px, 380px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Subtle gradient overlay at bottom of photo */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FEF4EA]/40 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>

        </div>

        {/* OpinionWay-styled 4-Column Key Competencies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 mt-10 border-t border-b border-[#E9E3DD] bg-white/40">
          
          <div className="p-6 text-left border-b sm:border-b-0 sm:border-r border-[#E9E3DD] space-y-3 hover:bg-white/60 transition-colors duration-300">
            <div className="text-[#8A5082]">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-lg text-[#3B2E40]">Business Intelligence</h4>
            <p className="text-xs text-foreground/75 leading-relaxed font-light">
              {language === "fr" 
                ? "Conception de tableaux de bord décisionnels avancés sous Power BI, Tableau et Excel."
                : "Designing advanced decision-making dashboards in Power BI, Tableau, and Excel."
              }
            </p>
          </div>

          <div className="p-6 text-left border-b sm:border-b-0 lg:border-r border-[#E9E3DD] space-y-3 hover:bg-white/60 transition-colors duration-300">
            <div className="text-[#CB2F58]">
              <Bot className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-lg text-[#3B2E40]">NLP & IA Qualitative</h4>
            <p className="text-xs text-foreground/75 leading-relaxed font-light">
              {language === "fr" 
                ? "Optimisation et codification assistée par LLM des réponses d'enquêtes ouvertes."
                : "LLM-assisted optimization and coding of qualitative open-ended survey text."
              }
            </p>
          </div>

          <div className="p-6 text-left border-b sm:border-r border-[#E9E3DD] space-y-3 hover:bg-white/60 transition-colors duration-300">
            <div className="text-[#8A5082]">
              <Binary className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-lg text-[#3B2E40]">Data Scripting</h4>
            <p className="text-xs text-foreground/75 leading-relaxed font-light">
              {language === "fr" 
                ? "Manipulation, requêtage et nettoyage de bases de données volumineuses via SQL et Python."
                : "Manipulating, querying, and cleaning large datasets using SQL and Python."
              }
            </p>
          </div>

          <div className="p-6 text-left space-y-3 hover:bg-white/60 transition-colors duration-300">
            <div className="text-[#CB2F58]">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-lg text-[#3B2E40]">Survey Operations</h4>
            <p className="text-xs text-foreground/75 leading-relaxed font-light">
              {language === "fr" 
                ? "Scripting d'enquêtes quantitatives terrain et en ligne (SurveyToGo, CAWI, CATI)."
                : "Scripting field and online surveys using SurveyToGo, CAWI, and CATI."
              }
            </p>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-6">
          <button
            onClick={scrollToAbout}
            className="animate-gentle-bounce hover:scale-105 transition-all duration-300"
            aria-label="Scroll to about section"
          >
            <div className="glass glass-hover rounded-full w-10 h-10 flex items-center justify-center border border-[#E9E3DD] bg-white/70">
              <ChevronDown className="w-5 h-5 text-[#8A5082]" />
            </div>
          </button>
        </div>

      </div>
    </section>
  )
}
