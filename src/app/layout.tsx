import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { profile } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Kondapalle Akshaya (Akshaya Kondapalle) — Generative AI & Data Systems Engineer",
  description:
    "Portfolio of Kondapalle Akshaya (Akshaya Kondapalle), M.Tech AI & ML candidate at SRM University-AP. Building multi-LLM orchestration engines, RAG evaluation frameworks, multimodal generative models, and DuckDB OLAP analytics systems.",
  keywords: [
    "Kondapalle Akshaya",
    "Akshaya Kondapalle",
    "Akshaya Kondapalli",
    "Kondapalli Akshaya",
    "Akshaya SRM University-AP",
    "Generative AI Engineer",
    "Machine Learning",
    "RAG",
    "LLM Orchestration",
    "Data Science",
    "DuckDB",
    "PyTorch",
    "SRM University-AP",
  ],
  authors: [{ name: "Kondapalle Akshaya", url: siteUrl }],
  alternates: {
    canonical: "/",
  },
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
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  openGraph: {
    url: "/",
    title:
      "Kondapalle Akshaya (Akshaya Kondapalle) — Generative AI & Data Systems Engineer",
    description:
      "Architecting multi-LLM orchestration engines, RAG evaluation pipelines, multimodal generative models, and high-throughput analytics platforms.",
    type: "website",
    locale: "en_US",
    siteName: "Kondapalle Akshaya",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Kondapalle Akshaya (Akshaya Kondapalle) — Generative AI & Data Systems Engineer",
    description:
      "Architecting multi-LLM orchestration engines, RAG evaluation pipelines, multimodal generative models, and high-throughput analytics platforms.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Kondapalle Akshaya",
      alternateName: [
        "Akshaya Kondapalle",
        "Akshaya Kondapalli",
        "Kondapalli Akshaya",
      ],
      url: siteUrl,
      email: `mailto:${profile.email}`,
      jobTitle: "Generative AI & Data Systems Engineer",
      description: profile.tagline,
      sameAs: [profile.github, profile.linkedin],
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "SRM University-AP",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Siddartha Educational Academy Group of Institutions",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Amaravati",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Generative AI",
        "Large Language Models",
        "RAG",
        "LangChain",
        "PyTorch",
        "FAISS",
        "DuckDB",
        "Machine Learning",
        "Data Analytics",
      ],
    },
    {
      "@type": "WebSite",
      name: "Kondapalle Akshaya — Portfolio",
      alternateName: [
        "Akshaya Kondapalle Portfolio",
        "Akshaya Kondapalli Portfolio",
      ],
      url: siteUrl,
    },
  ],
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${instrumentSerif.variable} ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased overflow-x-clip">
        <div aria-hidden="true" className="noise-overlay" />
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
