import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';

import './globals.css';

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
  title: {
    default: "NOSTEK - Création de sites web ",
    template: "%s | NOSTEK",
  },
  description: "NOSTEK conçoit des sites web modernes et des solutions digitales adaptées à votre activité.",
};

// Structure commune à toutes les pages 
export default function Rootlayout({ children, }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  )
}