import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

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

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kondapalle Akshaya — Generative AI & Data Systems Engineer",
  description:
    "Portfolio of Kondapalle Akshaya, M.Tech AI & ML candidate at SRM University-AP. Building multi-LLM orchestration engines, RAG evaluation frameworks, multimodal generative models, and high-throughput analytics systems.",
  keywords: [
    "Kondapalle Akshaya",
    "Generative AI Engineer",
    "Machine Learning",
    "RAG",
    "LLM Orchestration",
    "Data Science",
    "DuckDB",
    "PyTorch",
    "SRM University-AP",
  ],
  authors: [{ name: "Kondapalle Akshaya", url: "https://github.com/KAkshaya21" }],
  openGraph: {
    title: "Kondapalle Akshaya — Generative AI & Data Systems Engineer",
    description:
      "Architecting multi-LLM orchestration engines, RAG evaluation pipelines, multimodal generative models, and high-throughput analytics platforms.",
    type: "website",
    locale: "en_US",
    siteName: "Kondapalle Akshaya",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kondapalle Akshaya — Generative AI & Data Systems Engineer",
    description:
      "Architecting multi-LLM orchestration engines, RAG evaluation pipelines, multimodal generative models, and high-throughput analytics platforms.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kondapalle Akshaya",
  jobTitle: "Generative AI & Data Systems Engineer",
  email: "mailto:akshayakondapalle@gmail.com",
  url: siteUrl,
  sameAs: [
    "https://github.com/KAkshaya21",
    "https://www.linkedin.com/in/kondapalle-akshaya",
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "SRM University-AP",
  },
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
      className={`dark ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased overflow-x-clip">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
