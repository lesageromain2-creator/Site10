import type { Metadata } from "next";
import { Libre_Baskerville, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import imagesMap from "../../content/images-map.json";

const fontHeading = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const fontBody = Source_Serif_4({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Galerie Saint-Georges";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${siteName} — Galerie d’art contemporain à Lyon`,
  description:
    "Galerie contemporaine place Saint-Jean à Lyon : expositions, vernissages, conseil en acquisition, tirages et encadrement. Médiation accessible, espace blanc.",
  keywords: [
    "galerie art Lyon",
    "galerie contemporaine Lyon",
    "exposition Vieux Lyon",
    "galerie Saint-Jean",
    "Galerie Saint-Georges",
  ],
  openGraph: {
    title: `${siteName} — Art contemporain · Lyon`,
    description:
      "Expositions, événements et accompagnement : découvrez la programmation au cœur du Vieux Lyon.",
    images: [{ url: imagesMap.hero, width: 1200, height: 630, alt: "Galerie Saint-Georges" }],
  },
  robots: "index, follow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${fontHeading.variable} ${fontBody.variable}`}>
      <body className="antialiased font-body bg-paper text-ink min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
