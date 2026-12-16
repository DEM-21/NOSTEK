import type { Metadata } from "next";
import RealisationsPage from "@/components/realisations/RealisationsPage";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Découvrez les réalisations de NOSTEK : des sites web sur mesure pour entrepreneurs, artisans et entreprises, alliant design, performance et expérience utilisateur.",
  alternates: { canonical: "/realisations" },
}; 

export default function Page() {
  return <RealisationsPage />;
}



