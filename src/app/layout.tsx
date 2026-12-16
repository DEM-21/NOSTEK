import type { Metadata } from 'next';
import { Inter, Manrope, } from 'next/font/google';

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import './globals.css';
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";



// Police utilisée pour les textes
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// police utilisée pour les titres
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

// Informations génerales du site
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "NOSTEK - Création de sites web ",
    template: "%s | NOSTEK",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: "NOSTEK",
    locale: "fr_FR",
    title: "NOSTEK - Création de sites web ",
    description: siteConfig.description,
    url: siteConfig.url,
    
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Structure commune à toutes les pages 
export default function Rootlayout({ children, }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr" data-scroll-behavior="smooth" className={cn(inter.variable, manrope.variable, "font-sans")}>
      <body>
        <Header />

        {children}

        <Footer />
      </body>
    </html>
  )
}