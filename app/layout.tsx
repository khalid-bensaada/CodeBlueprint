import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { openGraphDefaults, siteUrl } from "@/data/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const description =
  "Apprenez les Design Patterns Creational, Structural et Behavioral avec des exemples TypeScript.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "CodeBlueprint", template: "%s | CodeBlueprint" },
  description,
  openGraph: {
    ...openGraphDefaults,
    type: "website",
    title: "CodeBlueprint",
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
