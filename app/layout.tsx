import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
