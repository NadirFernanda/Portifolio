import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLanguage, languages } from "@/i18n/routing";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";
import { showTestimonials } from "@/lib/server/testimonialFeature";
import "@/app/globals.css";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export const dynamicParams = false;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fernandagoncalves.dev";
const OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Fernanda Gonçalves | Computer Engineer",
    template: "%s | Fernanda Gonçalves",
  },
  description:
    "Computer Engineer building web platforms, APIs and Linux infrastructure for organizations in healthcare, education, connectivity and mining. Based in Angola and open to remote opportunities.",
  keywords: [
    "Computer Engineer",
    "Full Stack Developer",
    "Systems Architect",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Linux",
    "Nginx",
    "Remote Developer",
    "Angola",
  ],
  authors: [{ name: "Fernanda Gonçalves" }],
  creator: "Fernanda Gonçalves",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Fernanda Gonçalves",
    title: "Fernanda Gonçalves | Computer Engineer",
    description:
      "Building scalable web systems, APIs, and Linux infrastructure — from architecture to production deploy.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Fernanda Gonçalves — Computer Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fernanda Gonçalves | Computer Engineer",
    description:
      "Building scalable web systems, APIs, and Linux infrastructure.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Fernanda Gonçalves",
              jobTitle: "Computer Engineer",
              url: SITE_URL,
              sameAs: [
                "https://www.linkedin.com/in/fernanda-gon%C3%A7alves-70892a350/",
                "https://github.com/NadirFernanda",
              ],
              knowsAbout: [
                "Next.js",
                "Node.js",
                "PostgreSQL",
                "Linux",
                "Nginx",
                "PHP",
                "Laravel",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <LanguageProvider>
          <Navbar showTestimonials={showTestimonials()} />
          {children}
        </LanguageProvider>
        {process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
            strategy="lazyOnload"
          />
        )}
        <Analytics />
      </body>
    </html>
  );
}
