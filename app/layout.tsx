import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, DM_Sans } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/lib/data/site";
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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — Software Engineer | Full Stack Developer | Technology Consultant`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.intro,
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
    "OpenAI API",
    "Google Gemini API",
  ],
  authors: [{ name: siteConfig.copyrightName }],
  creator: siteConfig.copyrightName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Software Engineer | Full Stack Developer | Technology Consultant`,
    description: siteConfig.intro,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Software Engineer | Full Stack Developer | Technology Consultant`,
    description: siteConfig.intro,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#131210" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{var k="ds-palette";var p=localStorage.getItem(k)||"matte-cream";var darkIds={ "obsidian-gloss":1, "matte-carbon":1, "solar-amber":1 };var valid={ "matte-cream":1, "pure-white":1, "obsidian-gloss":1, "matte-carbon":1, "solar-amber":1 };if(!valid[p])p="matte-cream";var d=document.documentElement;d.dataset.palette=p;if(darkIds[p]){d.classList.add("dark");d.dataset.theme="dark";}else{d.classList.remove("dark");d.dataset.theme="light";}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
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
      data-palette="matte-cream"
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
        <AppProviders>
          <a
            href="#main-content"
            className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-full focus-visible:bg-brand focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-brand-foreground"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
