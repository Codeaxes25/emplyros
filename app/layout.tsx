import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { marketRegions, site } from "@/lib/site";
import { DemoRequestModal } from "@/components/demo-request-modal";
import { CursorSparkles } from "@/components/cursor-sparkles";
import { KineticTypography } from "@/components/kinetic-typography";

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.BING_SITE_VERIFICATION?.trim();
const canIndex = process.env.ALLOW_SEARCH_INDEXING !== "false";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "EmplyrOS — Connected HRMS & People Intelligence", template: "%s | EmplyrOS" },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "HRMS software India",
    "employee management software",
    "payroll and attendance management",
    "AI HR software India",
    "people intelligence platform",
    "AI recruitment software",
    "workforce analytics",
    "talent management software",
    "HR technology for Indian businesses",
  ],
  openGraph: { type: "website", locale: "en_IN", siteName: "EmplyrOS", title: "EmplyrOS — Connected HRMS & People Intelligence", description: site.description },
  twitter: { card: "summary_large_image", title: "EmplyrOS — Connected HRMS & People Intelligence", description: site.description },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
  robots: {
    index: canIndex,
    follow: canIndex,
    googleBot: {
      index: canIndex,
      follow: canIndex,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${site.url}/#organization`,
                  name: "EmplyrOS",
                  url: site.url,
                  email: site.email,
                  telephone: site.phone,
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "sales",
                    email: site.email,
                    telephone: site.phone,
                    availableLanguage: ["English", "Hindi"],
                  },
                  areaServed: marketRegions.flatMap(({ name, cities }) => [
                    { "@type": "AdministrativeArea", name },
                    ...cities.map((city) => ({ "@type": "City", name: city })),
                  ]),
                  description: "EmplyrOS is an AI-powered people intelligence ecosystem positioned as the Company Brain.",
                },
                {
                  "@type": "WebSite",
                  "@id": `${site.url}/#website`,
                  name: "EmplyrOS",
                  url: site.url,
                  publisher: { "@id": `${site.url}/#organization` },
                },
              ],
            }),
          }}
        />
        <Header />
        <DemoRequestModal />
        <CursorSparkles />
        <main className="flex-1">
          {children}
        </main>
        <div className="closing-scroll-scene">
          <KineticTypography />
          <Footer />
        </div>
      </body>
    </html>
  );
}
