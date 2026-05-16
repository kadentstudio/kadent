import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kadent Studio — Modernización de productos digitales",
  description:
    "Llevamos su producto digital al nivel que su empresa ya alcanzó. Modernizamos su web, portal o sistema sin detener la operación y sin empezar de cero.",
  keywords: [
    "modernización web",
    "desarrollo web",
    "replatforming",
    "producto digital",
    "Venezuela",
    "LATAM",
    "Kadent Studio",
  ],
  authors: [{ name: "Kadent Studio" }],
  openGraph: {
    title: "Kadent Studio — Modernización de productos digitales",
    description:
      "Llevamos su producto digital al nivel que su empresa ya alcanzó. Sin detener nada, sin empezar de cero.",
    url: "https://kadentstudio.com",
    siteName: "Kadent Studio",
    locale: "es_VE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kadent Studio — Modernización de productos digitales",
    description:
      "Llevamos su producto digital al nivel que su empresa ya alcanzó. Sin detener nada, sin empezar de cero.",
  },
  metadataBase: new URL("https://kadentstudio.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-paper relative">
        {children}
      </body>
    </html>
  );
}
