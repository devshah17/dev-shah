import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/lib/data/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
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
    { media: "(prefers-color-scheme: light)", color: "#faf8f4" },
    { media: "(prefers-color-scheme: dark)", color: "#11100e" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{var k="ds-theme";var t=localStorage.getItem(k);var d=document.documentElement;if(t==="dark"){d.classList.add("dark");d.dataset.theme="dark";}else{d.classList.remove("dark");d.dataset.theme="light";}}catch(e){}})();`;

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
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "SQL",
      "Cloud Infrastructure",
      "AI Integration",
    ],
  };

  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable} h-full`}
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
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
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
