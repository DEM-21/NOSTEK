import type { Metadata } from "next";
import AproposPage from "@/components/apropos/AproposPage";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez NOSTEK : notre vision, nos valeurs et notre manière d’accompagner entrepreneurs, artisans et entreprises dans la création de leur site web.",
  alternates: { canonical: "/a-propos" },
};

export default function Page() {
  return <AproposPage />;
}