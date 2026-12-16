import type { Metadata } from "next";

import FAQ from "@/components/home/FAQ";
import CTAFinal from "@/components/home/CTAFinal";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Découvrez les réponses aux questions fréquentes sur NOSTEK : notre approche, nos services et notre expertise en création de sites web pour entrepreneurs, artisans et entreprises.",
  alternates: { canonical: "/faq" },
};



export default function FAQHero() {
  return (
    <main>
   
    <FAQ/>

    <CTAFinal/>
    </main>
  );
}