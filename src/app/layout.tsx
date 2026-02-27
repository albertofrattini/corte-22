import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Corte XXII — Bed & Breakfast a Borgomanero",
  description:
    "Nel cuore di Borgomanero, a pochi passi dal Lago d'Orta e dal Lago Maggiore. Un bed & breakfast intimo e raffinato in una corte storica ristrutturata.",
  keywords: [
    "Bed and Breakfast",
    "Borgomanero",
    "Lago d'Orta",
    "Lago Maggiore",
    "Piemonte",
    "B&B",
    "Corte XXII",
    "alloggio",
    "camera",
    "soggiorno",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${cormorant.variable} ${inter.variable} font-sans antialiased bg-white text-stone-900`}
      >
        {children}
      </body>
    </html>
  );
}
