import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection, Info } from "@/components/legal/LegalPage";
import { legalInfo as l } from "@/lib/legalInfo";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Informations légales du site NOSTEK : éditeur, hébergeurs et contact.",
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales" updatedAt={l.lastUpdated}>
      <LegalSection title="Éditeur du site">
        <p>
          Le site {l.brandName} est édité par{" "}
          <strong>
            <Info value={l.ownerName} />
          </strong>
          , {l.status}, exerçant sous le nom commercial {l.brandName}.
        </p>
        <ul>
          <li>
            Adresse : <Info value={l.address} />
          </li>
          <li>
            SIRET : <Info value={l.siret} />
          </li>
          <li>
            E-mail : <Info value={l.email} />
          </li>
          <li>
            Téléphone : <Info value={l.phone} />
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Directeur de la publication">
        <p>
          <Info value={l.ownerName} />, en qualité d&apos;éditeur du site.
        </p>
      </LegalSection>

      <LegalSection title="Hébergement">
        <p>Le site est hébergé par les prestataires suivants :</p>
        <ul>
          {l.hosts.map((host) => (
            <li key={host.role}>
              <strong>{host.role}</strong> : <Info value={host.name} />,{" "}
              <Info value={host.address} />, <Info value={host.phone} />
            </li>
          ))}
        </ul>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          Les textes, images, logos, éléments graphiques et le code de ce site
          sont la propriété de l&apos;éditeur, sauf mention contraire. Toute
          reproduction ou réutilisation sans autorisation écrite préalable est
          interdite.
        </p>
      </LegalSection>

      <LegalSection title="Données personnelles">
        <p>
          Le traitement des données saisies dans le formulaire de contact est
          décrit dans notre{" "}
          <Link href="/politique-de-confidentialite">
            politique de confidentialité
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Pour toute question concernant le site, vous pouvez écrire à{" "}
          <Info value={l.email} /> ou utiliser la{" "}
          <Link href="/contact">page de contact</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}