import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";
import FloatingOfferButton from "@/components/FloatingOfferButton";
import ScrollToTop from "@/components/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Cemre Klima | İzmir Isı Pompası Montajı & Bakım | Buca Yerden Isıtma",
  description: "İzmir'de profesyonel ısı pompası montajı ve bakım servisi. Yerden ısıtma, sirkülasyon pompası, oda termostatı, boyler tankları. Buca merkezli 15+ yıllık deneyim. 7/24 servis. ☎ 0551 417 55 24",
  keywords: "izmir ısı pompası, buca ısı pompası, ısı pompası fiyatları izmir, ısı pompası montajı izmir, izmir yerden ısıtma, buca yerden ısıtma, izmir sirkülasyon pompası, buca klima bakım, oda termostatı izmir, boyler tankı izmir, ısı pompası servisi izmir, klima bakımı izmir, ısıtma sistemleri izmir, ısı pompası tamiri buca",
  authors: [{ name: "Cemre Klima" }],
  verification: {
    google: "RJ9sC2NWTRvi6CQvw_x35YlFhNLaWgkDwXc_CkaOmjA",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Cemre Klima | İzmir Isı Pompası Montajı ve Yerden Isıtma Uzmanı",
    description: "İzmir Buca'da 15+ yıllık deneyimle ısı pompası montajı, yerden ısıtma, sirkülasyon pompası ve bakım servisi. Profesyonel çözümler için hemen arayın!",
    type: "website",
    locale: "tr_TR",
    siteName: "Cemre Klima",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-1JL7Q7E5D8"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-1JL7Q7E5D8');
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingCallButton />
        <FloatingOfferButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
