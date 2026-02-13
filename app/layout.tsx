import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mindset em 90 Dias — Transforme Sua Mente",
  description:
    "O método prático de reprogramação mental em 90 dias. Mude seus hábitos, conquiste clareza e confiança. Por apenas R$ 27,00.",
  keywords: [
    "mindset",
    "desenvolvimento pessoal",
    "reprogramação mental",
    "ebook",
    "autoajuda",
    "90 dias",
  ],
  openGraph: {
    title: "Mindset em 90 Dias — Transforme Sua Mente",
    description:
      "O método prático de reprogramação mental em 90 dias. Mude seus hábitos, conquiste clareza e confiança. Por apenas R$ 27,00.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/images/capa.png",
        width: 800,
        height: 1200,
        alt: "Mindset em 90 Dias — Capa do Ebook",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindset em 90 Dias — Transforme Sua Mente",
    description:
      "O método prático de reprogramação mental em 90 dias. Por apenas R$ 27,00.",
    images: ["/images/capa.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        {gtmId && (
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {children}
      </body>
    </html>
  );
}
