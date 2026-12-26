import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://naveen-kumar-c.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Naveen Kumar C | Senior Software Test Engineer | Playwright · Selenium · AI-Assisted QA",
    template: "%s | Naveen Kumar C",
  },
  description:
    "Portfolio of Naveen Kumar C — Senior Software Test Engineer with 8.9 years across e-commerce, finance, retail / POS, HR, and healthcare. Expert in Selenium, Playwright, Java, JavaScript, Rest Assured, Postman, JMeter, and AI-assisted QA with ChatGPT, Claude, GitHub Copilot, and Playwright MCP.",
  keywords: [
    "Naveen Kumar C",
    "Naveen Kumar Chitrarasu",
    "Senior Software Test Engineer",
    "SDET",
    "QA Automation",
    "Selenium WebDriver",
    "Playwright",
    "Java",
    "JavaScript",
    "TestNG",
    "Cucumber",
    "BDD",
    "Page Object Model",
    "Rest Assured",
    "Postman",
    "REST APIs",
    "GraphQL",
    "JMeter",
    "Performance Testing",
    "ChatGPT",
    "Claude",
    "GitHub Copilot",
    "Playwright MCP",
    "JIRA",
    "Zephyr",
    "TestRail",
    "ALM",
    "Jenkins",
    "MySQL",
    "Adobe Commerce",
    "Magento",
    "CashStar",
    "CareDirector",
    "Altimetrik",
    "OneAdvanced",
    "Indium",
    "E-commerce",
    "Finance",
    "Healthcare",
    "Retail POS",
    "Chennai",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Naveen Kumar C | Senior Software Test Engineer",
    description:
      "Portfolio of Naveen Kumar C — 8.9 years in Selenium, Playwright, Rest Assured, JMeter, and AI-assisted QA across e-commerce, finance, retail, and healthcare.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Naveen Kumar C | Senior Software Test Engineer",
    description:
      "Playwright + Selenium + AI-assisted QA across six domains.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Senior Software Test Engineer",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  sameAs: [personal.links.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Altimetrik",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "RMK College of Engineering and Technology",
  },
  knowsAbout: [
    "Test Automation",
    "Selenium WebDriver",
    "Playwright",
    "Java",
    "JavaScript",
    "TestNG",
    "Cucumber",
    "Page Object Model",
    "Rest Assured",
    "Postman",
    "REST APIs",
    "GraphQL",
    "JMeter",
    "ChatGPT",
    "Claude",
    "GitHub Copilot",
    "Playwright MCP",
    "E-commerce Testing",
    "Finance Testing",
    "Healthcare Testing",
    "Retail POS",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
