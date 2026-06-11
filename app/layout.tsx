import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Poppins } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/contexts/language-context"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
})


export const metadata: Metadata = {
  title: "Maeva Yasmine Konan | Data Analyst & BI Specialist",
  description:
    "Portfolio professionnel de Maeva Yasmine Konan, Data Analyste et Spécialiste Business Intelligence. Experte en Power BI, SQL, Python, et valorisation des verbatims clients.",
  keywords: [
    "Maeva Yasmine Konan",
    "Data Analyst",
    "Business Intelligence",
    "Power BI",
    "Tableau",
    "SQL Server",
    "Python",
    "VerbatimAI",
    "OpinionWay SSA",
    "GDSC Lead",
    "Women Techmakers Abidjan",
    "Data Analysis Côte d'Ivoire",
  ],
  authors: [{ name: "Maeva Yasmine Konan" }],
  creator: "Maeva Yasmine Konan",
  publisher: "Maeva Yasmine Konan",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_CI",
    alternateLocale: "en_US",
    url: "https://maevakonan.com",
    siteName: "Maeva Yasmine Konan Portfolio",
    title: "Maeva Yasmine Konan | Data Analyst & BI Specialist",
    description:
      "Portfolio professionnel de Maeva Yasmine Konan. Spécialisée en études de marché, traitement de données qualitatives et quantitatives et solutions d'intelligence d'affaires.",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Maeva Yasmine Konan - Data Analyst & BI Specialist Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maeva Yasmine Konan | Data Analyst & BI Specialist",
    description:
      "Portfolio professionnel de Maeva Yasmine Konan. Spécialisée en études de marché et solutions d'intelligence d'affaires.",
    images: ["/images/profile.jpg"],
  },
  alternates: {
    canonical: "https://maevakonan.com",
    languages: {
      "fr-CI": "https://maevakonan.com/fr",
      "en-US": "https://maevakonan.com/en",
    },
  },
  generator: "Next.js",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${poppins.variable} ${cormorant.variable} antialiased`}>
      <head>
        <link rel="preload" href="/images/profile.jpg" as="image" type="image/jpeg" />
        <link rel="preload" href="/images/background.jpg" as="image" type="image/jpeg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://maevakonan.com/#person",
                  name: "Maeva Yasmine Konan",
                  alternateName: "Maeva Konan",
                  description:
                    "Data Analyste et Spécialiste BI avec expertise en market research, NLP (VerbatimAI), Power BI, et leadership technologique.",
                  jobTitle: ["Data Analyst", "BI Specialist", "Developer Community Leader"],
                  worksFor: [
                    {
                      "@type": "Organization",
                      "@id": "https://maevakonan.com/#opinionway",
                      name: "OpinionWay Afrique Subsaharienne",
                      url: "https://www.opinion-way.com/",
                      description: "Institut d'études marketing et d'opinion pionnier en innovation",
                    },
                  ],
                  nationality: "Côte d'Ivoire",
                  url: "https://maevakonan.com",
                  image: "https://maevakonan.com/images/profile.jpg",
                  sameAs: [
                    "https://www.linkedin.com/in/ma%C3%A9va-yasmine-konan/",
                  ],
                  knowsAbout: [
                    "Data Analysis",
                    "Business Intelligence",
                    "Power BI",
                    "Tableau",
                    "SQL Server",
                    "Python",
                    "NLP",
                    "Qualitative Coding",
                    "Survey Scripting",
                    "Public Speaking",
                    "Community Leadership",
                  ],
                  alumniOf: "AGITEL-FORMATION",
                  hasOccupation: {
                    "@type": "Occupation",
                    name: "Data Analyst & BI Specialist",
                    description:
                      "Modélisation et analyse de données, reporting décisionnel, développement d'outils NLP collaboratifs.",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://maevakonan.com/#website",
                  url: "https://maevakonan.com",
                  name: "Maeva Yasmine Konan Portfolio",
                  description: "Portfolio professionnel de Maeva Yasmine Konan - Data Analyst & BI Specialist",
                  publisher: {
                    "@id": "https://maevakonan.com/#person",
                  },
                  inLanguage: ["fr-CI", "en-US"],
                },
              ],
            }),
          }}
        />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
      </head>
      <body className={`${poppins.variable} ${cormorant.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
