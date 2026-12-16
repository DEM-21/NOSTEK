import type { Metadata } from "next";
import ServicesPage from "@/components/services/ServicesPage";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Découvrez les services de NOSTEK : création de sites web, développement d'applications, et solutions digitales sur mesure pour votre entreprise.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <ServicesPage />;
}
