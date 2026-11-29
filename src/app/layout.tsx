import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PlatformTour } from "@/components/PlatformTour";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal"],
  variable: "--font-bodoni",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HAE Services — Publishing, Brand Identity & Software Engineering House",
  description:
    "HAE Services is a multidisciplinary studio delivering eBooks, flagship websites, custom web apps, native mobile apps, technical SEO, brand identity systems, and graphic design under one senior roof.",
  keywords: [
    "HAE Services",
    "eBook design and publishing",
    "custom web design",
    "web application development",
    "native mobile apps",
    "technical SEO",
    "brand identity studio",
    "graphic design agency",
  ],
  openGraph: {
    title: "HAE Services — One House for Publishing, Brand & Software",
    description:
      "Multidisciplinary portfolio spanning eBooks, flagship websites, custom web apps, native iOS & Android apps, SEO, branding, and graphic design.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "HAE Services",
    description:
      "Multidisciplinary publishing, brand identity, graphic design, website, web application, native mobile app, and technical SEO house.",
    email: "commissions@haeservices.studio",
    serviceType: [
      "eBooks & Digital Publishing",
      "Flagship Web Design & Engineering",
      "Custom Web Applications",
      "Native iOS & Android Mobile Apps",
      "Technical SEO & Search Growth",
      "Brand Identity Systems",
      "Graphic & Editorial Design",
    ],
  };

  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-obsidian text-alabaster font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <SmoothScrollProvider>
          {children}
          <PlatformTour />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
