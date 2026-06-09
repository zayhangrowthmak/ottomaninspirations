import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, Aref_Ruqaa } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BrassDefs } from "@/components/ui/icons";

/* Fraunces — a warm, high-contrast "old-style" serif. Stands in for the
   engraved, heritage feeling of an Ottoman wordmark. */
const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/* Aref Ruqaa — Ottoman calligraphic serif for the hero headline. */
const ottoman = Aref_Ruqaa({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-ottoman",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ottoman Inspirations — Hand-Forged Turkish Grinders",
  description:
    "Solid-brass coffee, pepper and black-seed grinders, handmade by the Sözen family in Istanbul for over 120 years. Bring the Turkish coffee ritual home.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${ottoman.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-espresso text-cream">
        <BrassDefs />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
