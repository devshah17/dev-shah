import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, DM_Sans } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import {
  getDbInsights,
  getDbProjects,
  getDbSiteConfig,
} from "@/lib/server/portfolio-data";
import { siteConfig as staticSiteConfig } from "@/lib/data/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const SEO_TITLE = "Dev Shah — Full-Stack Engineer & Consultant";
const SEO_DESCRIPTION =
  "Full-Stack Software Engineer (4+ yrs) building thoughtful React, Next.js, Node.js, DevOps & AI web apps. Available for consulting & senior roles.";

export const metadata: Metadata = {
  metadataBase: new URL(staticSiteConfig.siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: SEO_TITLE,
    template: `%s | ${staticSiteConfig.name}`,
  },
  description: SEO_DESCRIPTION,
  keywords: [
    "Dev Shah",
    "Software Engineer",
    "Full Stack Developer",
    "Technology Consultant",
    "JavaScript",
    "TypeScript",
    "Python",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Azure Cosmos DB",
    "Redis",
    "Socket.IO",
    "Kubernetes",
    "Claude",
    "OpenAI API",
    "Google Gemini API",
    "AI Workflows",
  ],
  authors: [{ name: staticSiteConfig.copyrightName }],
  creator: staticSiteConfig.copyrightName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: staticSiteConfig.name,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0d" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{var p=localStorage.getItem("ds-palette");var isDark=p==="obsidian-gloss";var d=document.documentElement;d.dataset.palette=isDark?"obsidian-gloss":"pure-white";if(isDark){d.classList.add("dark");d.dataset.theme="dark";}else{d.classList.remove("dark");d.dataset.theme="light";}}catch(e){}})();`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [siteConfig, projects, insights] = await Promise.all([
    getDbSiteConfig(),
    getDbProjects(),
    getDbInsights(),
  ]);

  const sameAs = [
    siteConfig.contacts.linkedin,
    siteConfig.contacts.github,
    siteConfig.contacts.x,
    siteConfig.contacts.instagram,
  ].filter((url): url is string => Boolean(url));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.copyrightName,
    jobTitle: "Software Engineer | Full Stack Developer | Technology Consultant",
    description: siteConfig.intro,
    sameAs,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Full Stack Software Engineering",
      "Technology Consulting",
      "Web Application Architecture",
      "React.js",
      "Next.js",
      "Node.js",
      "MongoDB",
      "Azure Cosmos DB",
      "Redis",
      "Socket.IO",
      "Cloud Infrastructure",
      "AI Integration",
    ],
  };

  return (
    <html
      lang="en"
      data-theme="light"
      data-palette="pure-white"
      suppressHydrationWarning
      className={`${bricolage.variable} ${dmSans.variable} ${caveat.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProviders
          projects={projects}
          insights={insights}
          siteConfig={siteConfig}
        >
          <a
            href="#main-content"
            className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-full focus-visible:bg-brand focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-brand-foreground"
          >
            Skip to content
          </a>
          <Navbar siteConfig={siteConfig} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer siteConfig={siteConfig} />
        </AppProviders>
      </body>
    </html>
  );
}
