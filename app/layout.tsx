import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { CookieConsent } from "@/components/CookieConsent";
import { business } from "@/lib/data";
import { autoRepairSchema } from "@/lib/schema";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default: "Taller Electromecánico en Asturias",
    template: `%s | ${business.name}`,
  },
  description:
    "Taller de electromecánica en Asturias. Diagnosis, electromecánica, mantenimiento y reparación profesional en el centro de Asturias.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${business.legalName} | Taller de Electromecánica en Asturias`,
    description:
      "Taller de electromecánica en Asturias. Diagnosis, electromecánica, mantenimiento y reparación profesional en el centro de Asturias.",
    siteName: business.name,
    locale: "es_ES",
    type: "website",
    images: [{ url: "/images/nave.jpg", width: 1360, height: 765 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${business.legalName} | Taller de Electromecánica en Asturias`,
    description:
      "Taller de electromecánica en Asturias. Diagnosis, electromecánica, mantenimiento y reparación profesional en el centro de Asturias.",
    images: ["/images/nave.jpg"],
  },
  icons: { icon: "/brand/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Saltar al contenido
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(autoRepairSchema()) }}
        />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <WhatsAppFloat />
        <CookieConsent />
      </body>
    </html>
  );
}
