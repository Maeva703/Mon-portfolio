"use client"

import { useLanguage } from "@/contexts/language-context"
import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Bot, Car, Globe, Lightbulb, MessageSquare, Languages, TrendingUp, Settings, CheckCircle2, User, Database } from "lucide-react"

export default function PortfolioSection() {
  const { t, language } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<"verbatim" | "windev">("verbatim")

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      id="portfolio"
      className="py-24 bg-[#FEF4EA] relative overflow-hidden scroll-mt-24"
    >
      {/* Decorative OpinionWay lights (Mauve/Purple & Crimson) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8A5082]/15 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#CB2F58]/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2.5s" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3B2E40] mb-4">
            {t("portfolio.title")}
          </h2>
          <p className="text-foreground/75 text-lg max-w-3xl mx-auto font-light">
            {t("portfolio.subtitle")}
          </p>
        </div>

        {/* Tab Buttons - OpinionWay colors */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab("verbatim")}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 border flex items-center gap-2 ${
              activeTab === "verbatim"
                ? "bg-[#8A5082] border-[#8A5082] text-white shadow-lg shadow-[#8A5082]/20 scale-105"
                : "glass border-[#E9E3DD] text-foreground/80 hover:bg-white/95 hover:text-primary"
            }`}
          >
            <Bot className="w-5 h-5" />
            <span>{t("portfolio.verbatim.title")} (NLP & IA)</span>
          </button>
          <button
            onClick={() => setActiveTab("windev")}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 border flex items-center gap-2 ${
              activeTab === "windev"
                ? "bg-[#3B2E40] border-[#3B2E40] text-white shadow-lg shadow-[#3B2E40]/20 scale-105"
                : "glass border-[#E9E3DD] text-foreground/80 hover:bg-white/95 hover:text-primary"
            }`}
          >
            <Car className="w-5 h-5" />
            <span>{t("portfolio.windev.title")} (WinDev)</span>
          </button>
        </div>

        {/* Active Tab View */}
        <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {activeTab === "verbatim" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Project Intro */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="bg-[#8A5082]/10 text-[#8A5082] border border-[#8A5082]/20 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                    {language === "fr" ? "Mémoire de Master" : "Master's Thesis"}
                  </span>
                  <span className="glass text-foreground/90 border border-[#E9E3DD] rounded-full px-3 py-1 text-xs font-medium bg-white/95">
                    OpinionWay SSA
                  </span>
                </div>
                
                <h3 className="text-3xl font-serif font-bold text-[#3B2E40] leading-snug">
                  {language === "fr" 
                    ? "Optimisation collaborative de la codification des réponses ouvertes à l'aide de l'IA" 
                    : "Collaborative optimization of open-ended response coding using AI"}
                </h3>

                <p className="text-foreground/85 leading-relaxed text-sm sm:text-base font-light">
                  {language === "fr"
                    ? "VerbatimAI résout le goulot d'étranglement de la codification qualitative dans les études de marché. Dans les flux traditionnels, classifier 4 000 à 5 000 verbatims prend entre 7 et 9 jours de travail. Ce système hybride Human-in-the-Loop automatise les cas évidents avec un score de confiance élevé (via GPT-4o/Claude/Gemini) et route les expressions locales (Nouchi, Dioula : 'Baara' = Travail) ou les faux amis complexes vers les analystes codeurs."
                    : "VerbatimAI solves the bottleneck of qualitative open-ended text coding in market research. In traditional workflows, coding 4,000 to 5,000 verbatims requires 7 to 9 working days. This Human-in-the-Loop hybrid system automatically classifies obvious responses with high confidence scores (via GPT-4o, Claude, and Gemini) and routes local cultural nuances, expressions (like Nouchi or Dioula), or linguistic false friends directly to human analysts."
                  }
                </p>

                {/* Cultural/Contextual Nuances (HITL Routing) */}
                <div className="glass rounded-2xl p-6 space-y-4 border border-[#E9E3DD] bg-white/95">
                  <h4 className="text-lg font-serif font-bold text-[#3B2E40] flex items-center gap-2">
                    <Globe className="w-5 h-5 text-[#8A5082]" />
                    <span>{language === "fr" ? "Traitement des Spécificités Locales (Afrique Francophone)" : "Handling Sub-Saharan Linguistic Nuances"}</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="bg-[#FEF4EA] p-4 rounded-xl border border-[#E9E3DD]">
                      <p className="font-semibold text-[#3B2E40] flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-[#CB2F58]" />
                        <span>Faux amis</span>
                      </p>
                      <p className="text-foreground/80 mt-1 font-light">« Ça gâte même pas »</p>
                      <p className="text-[#8A5082] font-medium mt-1">✓ Satisfaction (LLM routé)</p>
                    </div>
                    <div className="bg-[#FEF4EA] p-4 rounded-xl border border-[#E9E3DD]">
                      <p className="font-semibold text-[#3B2E40] flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#8A5082]" />
                        <span>Litotes culturelles</span>
                      </p>
                      <p className="text-foreground/80 mt-1 font-light">« On fait avec ce qu'on a »</p>
                      <p className="text-[#8A5082] font-medium mt-1">✓ Insatisfaction / Résignation</p>
                    </div>
                    <div className="bg-[#FEF4EA] p-4 rounded-xl border border-[#E9E3DD]">
                      <p className="font-semibold text-[#3B2E40] flex items-center gap-1.5">
                        <Languages className="w-3.5 h-3.5 text-[#CB2F58]" />
                        <span>Langues locales</span>
                      </p>
                      <p className="text-foreground/80 mt-1 font-light">« Baara » (Dioula)</p>
                      <p className="text-[#3B2E40] font-medium mt-1 flex items-center gap-1">
                        <User className="w-3 h-3 text-[#8A5082]" />
                        <span>Circuit Humain</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats & Dashboard */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="glass p-6 border-[#E9E3DD] space-y-6 bg-white/95">
                  <h4 className="text-lg font-serif font-bold text-[#3B2E40] flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#8A5082]" />
                    <span>{language === "fr" ? "Résultats & KPIs Clés" : "Results & Key KPIs"}</span>
                  </h4>
                  
                  {/* Auto-validés */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm font-semibold">
                      <span className="text-foreground/80">{language === "fr" ? "Taux d'Auto-validation" : "Auto-validation Rate"}</span>
                      <span className="text-[#8A5082]">91.8%</span>
                    </div>
                    <Progress value={91.8} className="bg-[#E9E3DD]/40" />
                    <p className="text-[10px] text-foreground/60">{language === "fr" ? "459 / 500 verbatims validés sans intervention humaine" : "459 / 500 verbatims validated without human intervention"}</p>
                  </div>

                  {/* Cohen's Kappa */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm font-semibold">
                      <span className="text-foreground/80">{language === "fr" ? "Accord Inter-Codeurs (Kappa de Cohen)" : "Inter-Coder Agreement (Cohen's Kappa)"}</span>
                      <span className="text-[#8A5082]">0.996</span>
                    </div>
                    <Progress value={99.6} className="bg-[#E9E3DD]/40" />
                    <p className="text-[10px] text-foreground/60">{language === "fr" ? "Accord brut IA-Humain quasi parfait (seuil 90%)" : "Near-perfect raw AI-Human agreement (90% threshold)"}</p>
                  </div>

                  {/* Speed and Cost Grid */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-[#8A5082]/10 border border-[#8A5082]/20 p-4 rounded-xl text-center">
                      <p className="text-2xl sm:text-3xl font-serif font-bold text-[#8A5082]">16.5x</p>
                      <p className="text-[10px] sm:text-xs text-foreground/80 mt-1 font-medium">
                        {language === "fr" ? "Plus rapide que l'humain" : "Faster than manual"}
                      </p>
                    </div>
                    <div className="bg-[#CB2F58]/5 border border-[#CB2F58]/10 p-4 rounded-xl text-center">
                      <p className="text-2xl sm:text-3xl font-serif font-bold text-[#CB2F58]">50x</p>
                      <p className="text-[10px] sm:text-xs text-foreground/80 mt-1 font-medium">
                        {language === "fr" ? "Réduction des coûts" : "Cost reduction"}
                      </p>
                    </div>
                  </div>

                  {/* Tech stack badge */}
                  <div className="border-t border-[#E9E3DD] pt-4 flex flex-wrap gap-2 justify-center">
                    <span className="bg-[#E9E3DD]/50 text-[#3B2E40] text-[10px] font-semibold px-2.5 py-1 rounded-lg">Python</span>
                    <span className="bg-[#E9E3DD]/50 text-[#3B2E40] text-[10px] font-semibold px-2.5 py-1 rounded-lg">GPT-4o</span>
                    <span className="bg-[#E9E3DD]/50 text-[#3B2E40] text-[10px] font-semibold px-2.5 py-1 rounded-lg">Claude Sonnet</span>
                    <span className="bg-[#E9E3DD]/50 text-[#3B2E40] text-[10px] font-semibold px-2.5 py-1 rounded-lg">Gemini Flash</span>
                    <span className="bg-[#E9E3DD]/50 text-[#3B2E40] text-[10px] font-semibold px-2.5 py-1 rounded-lg">SurveyToGo API</span>
                  </div>
                </Card>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* WINDEV */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="bg-[#3B2E40]/10 text-[#3B2E40] border border-[#3B2E40]/20 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                    {language === "fr" ? "Logiciel Sur Mesure" : "Custom Application"}
                  </span>
                  <span className="glass text-foreground/95 border border-[#E9E3DD] rounded-full px-3 py-1 text-xs font-medium bg-white/95">
                    DJOGANA Technologie
                  </span>
                </div>
                
                <h3 className="text-3xl font-serif font-bold text-[#3B2E40] leading-snug">
                  {language === "fr" 
                    ? "Gestion & Analyse de Flotte Automobile Professionnelle" 
                    : "Professional Vehicle Fleet Management & Analysis Tool"}
                </h3>

                <p className="text-foreground/85 leading-relaxed text-sm sm:text-base font-light">
                  {language === "fr"
                    ? "Développement complet d'une application professionnelle de gestion de parc automobile sous WinDev. Conçue pour optimiser le suivi opérationnel et analytique d'une flotte importante, l'application centralise les données de consommation, de maintenance préventive et d'affectation des véhicules, tout en générant des rapports de coûts analytiques pour la direction financière."
                    : "Full-cycle development of a professional vehicle fleet management database application using WinDev. Tailored to optimize the operational and analytical tracking of large automotive assets, the app centralizes fuel consumption, preventive maintenance history, and car assignments, while auto-generating cost-benefit analyses for decision-makers."
                  }
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card className="glass p-5 border-[#E9E3DD] bg-white/95">
                    <p className="font-semibold text-[#3B2E40] text-sm flex items-center gap-1.5">
                      <Database className="w-4 h-4 text-[#8A5082]" />
                      <span>{language === "fr" ? "Modélisation de Données" : "Database Modeling"}</span>
                    </p>
                    <p className="text-xs text-foreground/75 mt-2 font-light">
                      {language === "fr" ? "Architecture relationnelle pour suivre les coûts de carburant, les pannes et les chauffeurs." : "Relational schema storing fuel costs, repair logs, and driver histories."}
                    </p>
                  </Card>
                  <Card className="glass p-5 border-[#E9E3DD] bg-white/95">
                    <p className="font-semibold text-[#3B2E40] text-sm flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-[#8A5082]" />
                      <span>{language === "fr" ? "Module de Reporting" : "Reporting Module"}</span>
                    </p>
                    <p className="text-xs text-foreground/75 mt-2 font-light">
                      {language === "fr" ? "Génération d'états analytiques pour identifier les véhicules les moins rentables." : "Auto-generation of analytical reports targeting fleet depreciation and upkeep."}
                    </p>
                  </Card>
                </div>
              </div>

              {/* Stack for WINDEV */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="glass p-6 border-[#E9E3DD] space-y-4 bg-white/95">
                  <h4 className="text-lg font-serif font-bold text-[#3B2E40] flex items-center gap-2">
                    <Settings className="w-5 h-5 text-[#8A5082]" />
                    <span>{language === "fr" ? "Spécifications Techniques" : "Technical Specs"}</span>
                  </h4>
                  <ul className="text-xs sm:text-sm text-foreground/80 space-y-3 font-light">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#8A5082]" /> 
                      <span><strong>WinDev 26 / 27</strong> (WLanguage)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#8A5082]" /> 
                      <span><strong>SQL Server / HFSQL</strong> Classic</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#8A5082]" /> 
                      <span><strong>{language === "fr" ? "Modèle Conceptuel (MCD/MLD) optimisé" : "Optimized Conceptual Data Schema"}</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#8A5082]" /> 
                      <span><strong>{language === "fr" ? "Conception UI/UX orientée productivité" : "Productivity-driven UI Design"}</strong></span>
                    </li>
                  </ul>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
