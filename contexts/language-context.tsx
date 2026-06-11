"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "fr" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  fr: {
    // Navbar
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.portfolio": "Projets",
    "nav.talks": "Communauté",
    "nav.contact": "Contact",

    // Hero Section
    "hero.greeting": "Bienvenue sur mon **portfolio professionnel**",
    "hero.title": "Data Analyst & Spécialiste Business Intelligence",
    "hero.subtitle": "Je transforme les données complexes et les verbatims clients en décisions stratégiques grâce aux technologies BI et à l'IA.",
    "hero.card1": "Codification de verbatims assistée par LLM (Human-in-the-Loop).",
    "hero.card2": "Visualisation avancée sur Power BI, Tableau et Excel.",
    "hero.card3": "Scripting d'enquêtes terrain et en ligne (CAWI, CATI, SurveyToGo).",
    "hero.card4": "Ancienne Lead GDSC & membre active de WTM Cloud Abidjan.",

    // Trusted By Section
    "trustedBy.title": "Expériences & Partenaires",
    "trustedBy.subtitle":
      "Organisations et instituts qui m'ont fait confiance pour piloter leurs projets d'analyse de données et d'innovation numérique.",

    // Portfolio Section
    "portfolio.title": "Projets & Recherche",
    "portfolio.subtitle": "Études de cas concrètes alliant analyse quantitative, qualitative et technologies d'intelligence artificielle.",
    "portfolio.verbatim.title": "VerbatimAI",
    "portfolio.verbatim.desc": "Optimisation collaborative de la codification des réponses ouvertes à l'aide de l'IA (Master Thesis).",
    "portfolio.windev.title": "WINDEV Parc Auto",
    "portfolio.windev.desc": "Développement d'un logiciel sur mesure pour la gestion et l'analyse de flotte automobile chez DJOGANA.",

    // About Section
    "about.title": "À PROPOS DE MOI",
    "about.bio1":
      "Maeva Yasmine Konan est une **Analyste de données** et **Spécialiste BI** chevronnée, dotée d'un Master 2 en Informatique d'AGITEL-FORMATION. Spécialisée en études de marché et en traitement qualitatif/quantitatif de données, elle est reconnue pour sa rigueur et sa capacité à concevoir des architectures d'analyse performantes.",
    "about.bio2":
      "Durant son parcours chez **OpinionWay Afrique Subsaharienne**, elle a fait le pont entre les approches d'études traditionnelles et le NLP moderne en développant **VerbatimAI**, une solution hybride combinant des modèles de langage de pointe (GPT-4o, Claude, Gemini) et l'expertise de codeurs humains dans le respect des nuances linguistiques et culturelles locales.",
    "about.bio3":
      "Portée par l'esprit de partage, elle a dirigé la branche locale du **Google Developer Student Club (GDSC)** et s'implique activement dans la Core Team de **Women Techmakers (WTM) Cloud Abidjan** et **GDG Cloud Abidjan**. Elle est également membre de **Toastmasters International** depuis début 2026 pour aiguiser son leadership et sa prise de parole en public.",
    "about.links.title": "Liens utiles",
    "about.cta": "TÉLÉCHARGER MON CV",

    // Talks/Community Section
    "talks.title": "Engagement Communautaire & Leadership",
    "talks.description":
      "Passionnée par le partage de connaissances et la promotion des carrières féminines dans la tech, je participe activement à la structuration de l'écosystème numérique à Abidjan à travers divers ateliers et événements.",
    "talks.cta": "CONTACTEZ-MOI POUR COLLABORER",
    "talks.abidjan": "Abidjan, Côte d'Ivoire",
    "talks.international": "International",

    // Timeline / Experience
    "about.timeline.title": "Parcours & Expériences",
    "about.timeline.opw.role": "Data Analyst / Chargée d'études",
    "about.timeline.opw.company": "OpinionWay Afrique Subsaharienne",
    "about.timeline.opw.desc": "Scripting d'enquêtes marketing (SurveyToGo, CAWI, CATI), codification et analyse qualitative de verbatims clients via LLM, et conception de rapports BI (Power BI, Tableau, Excel).",
    "about.timeline.gdsc.role": "Lead Google Student Developer",
    "about.timeline.gdsc.company": "Google Developer Student Club",
    "about.timeline.gdsc.desc": "Direction du club étudiant, animation d'ateliers sur le Cloud et l'IA, et organisation de hackathons à fort impact communautaire.",
    "about.timeline.windev.role": "Développeur WINDEV (Stage)",
    "about.timeline.windev.company": "DJOGANA Technologie",
    "about.timeline.windev.desc": "Analyse fonctionnelle et développement complet d'un logiciel de gestion de parc automobile sous WinDev.",
    "about.timeline.edu.role": "Master & Cursus Informatique",
    "about.timeline.edu.company": "AGITEL-FORMATION",
    "about.timeline.edu.desc": "Master 2 Informatique (2024), Licence Professionnelle (2022) et BTS Informatique de Gestion (2021). Spécialisation en bases de données et Business Intelligence.",

    // Footer
    "footer.portfolio": "PORTFOLIO",
    "footer.portfolio.design": "Analyse de Données",
    "footer.about": "À PROPOS",
    "footer.about.bio": "Biographie",
    "footer.about.talks": "Communauté",
    "footer.connect": "CONTACT",
    "footer.connect.project": "Une opportunité ou un projet de données ?",
    "footer.connect.touch": "Entrer en contact",
    "footer.made": "CONÇU PAR",
  },
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.about": "About",
    "nav.portfolio": "Projects",
    "nav.talks": "Community",
    "nav.contact": "Contact",

    // Hero Section
    "hero.greeting": "Welcome to my **professional portfolio**",
    "hero.title": "Data Analyst & Business Intelligence Specialist",
    "hero.subtitle": "I turn complex datasets and customer verbatims into strategic decisions using BI technologies and AI.",
    "hero.card1": "LLM-assisted open-ended coding (Human-in-the-Loop).",
    "hero.card2": "Advanced data visualization on Power BI, Tableau, and Excel.",
    "hero.card3": "Survey scripting for field & online research (CAWI, CATI, SurveyToGo).",
    "hero.card4": "Former GDSC Lead & active member of WTM Cloud Abidjan.",

    // Trusted By Section
    "trustedBy.title": "Experiences & Partners",
    "trustedBy.subtitle":
      "Organizations and institutes that trusted my data analytics and digital innovation expertise.",

    // Portfolio Section
    "portfolio.title": "Projects & Research",
    "portfolio.subtitle": "Real-world case studies blending quantitative analysis, qualitative insights, and artificial intelligence.",
    "portfolio.verbatim.title": "VerbatimAI",
    "portfolio.verbatim.desc": "Collaborative optimization of open-ended response coding using AI (Master Thesis).",
    "portfolio.windev.title": "WINDEV Fleet Auto",
    "portfolio.windev.desc": "Development of a custom management and analytics software for a vehicle fleet at DJOGANA.",

    // About Section
    "about.title": "ABOUT ME",
    "about.bio1":
      "Maeva Yasmine Konan is a skilled **Data Analyst** and **BI Specialist** holding a Master's degree in Computer Science from AGITEL-FORMATION. Specializing in market research and qualitative/quantitative data processing, she is recognized for her rigor and design of high-performing analytical solutions.",
    "about.bio2":
      "During her journey at **OpinionWay Sub-Saharan Africa**, she bridged traditional research methods and modern NLP by designing **VerbatimAI**, a hybrid system combining advanced language models (GPT-4o, Claude, Gemini) with human coding expertise to handle local linguistic and cultural nuances.",
    "about.bio3":
      "Driven by a community spirit, she directed the local **Google Developer Student Club (GDSC)** chapter and actively participates as a Core Team member of **Women Techmakers (WTM) Cloud Abidjan** and **GDG Cloud Abidjan**. She is also a member of **Toastmasters International** to continuously sharpen her leadership and public speaking.",
    "about.links.title": "Quick Links",
    "about.cta": "DOWNLOAD RESUME",

    // Talks/Community Section
    "talks.title": "Community Engagement & Leadership",
    "talks.description":
      "Passionate about knowledge sharing and promoting women in tech careers, I actively support the growth of Abidjan's digital ecosystem by organizing workshops and community hackathons.",
    "talks.cta": "GET IN TOUCH TO COLLABORATE",
    "talks.abidjan": "Abidjan, Ivory Coast",
    "talks.international": "International",

    // Timeline / Experience
    "about.timeline.title": "Experience & Journey",
    "about.timeline.opw.role": "Data Analyst / Researcher",
    "about.timeline.opw.company": "OpinionWay Sub-Saharan Africa",
    "about.timeline.opw.desc": "Scripting marketing surveys (SurveyToGo, CAWI, CATI), LLM-assisted qualitative client verbatim coding, and designing business dashboards (Power BI, Tableau, Excel).",
    "about.timeline.gdsc.role": "Lead Google Student Developer",
    "about.timeline.gdsc.company": "Google Developer Student Club",
    "about.timeline.gdsc.desc": "Led the student chapter, hosted tech workshops on Cloud and AI, and organized local community-focused hackathons.",
    "about.timeline.windev.role": "WINDEV Developer (Intern)",
    "about.timeline.windev.company": "DJOGANA Technologie",
    "about.timeline.windev.desc": "Requirement analysis and software engineering of a vehicle fleet management app using WLanguage.",
    "about.timeline.edu.role": "Master's & Computer Science Studies",
    "about.timeline.edu.company": "AGITEL-FORMATION",
    "about.timeline.edu.desc": "Master's in Computer Science (2024), Bachelor's Degree (2022), and Associate Degree in IT Management (2021). Specializing in Databases and BI.",

    // Footer
    "footer.portfolio": "PORTFOLIO",
    "footer.portfolio.design": "Data Analysis & BI",
    "footer.about": "ABOUT ME",
    "footer.about.bio": "Short Biography",
    "footer.about.talks": "Community & Talks",
    "footer.connect": "CONNECT",
    "footer.connect.project": "Have a data project or an opportunity?",
    "footer.connect.touch": "Get in touch",
    "footer.made": "DESIGNED BY",
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "fr")) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

