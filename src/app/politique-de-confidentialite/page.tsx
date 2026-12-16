import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection, Info } from "@/components/legal/LegalPage";
import { legalInfo as l } from "@/lib/legalInfo";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment NOSTEK utilise les données saisies dans le formulaire de contact.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité" updatedAt={l.lastUpdated}>
      <LegalSection title="Qui est responsable de vos données ?">
        <p>
          Le responsable du traitement est{" "}
          <strong>
            <Info value={l.ownerName} />
          </strong>{" "}
          ({l.brandName}). Pour le contacter : <Info value={l.email} />. Les
          informations complètes de l&apos;éditeur figurent dans les{" "}
          <Link href="/mentions-legales">mentions légales</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Quelles données collectons-nous ?">
        <p>
          Le seul endroit du site où vous pouvez nous transmettre des données
          est le formulaire de contact. Il collecte :
        </p>
        <ul>
          <li>votre nom et votre adresse e-mail (obligatoires) ;</li>
          <li>votre téléphone et votre entreprise (facultatifs) ;</li>
          <li>le type de demande, et pour un devis, le budget et le délai ;</li>
          <li>le message que vous rédigez.</li>
        </ul>
        <p>
          Votre adresse IP est utilisée temporairement, en mémoire du serveur
          et pendant une heure au plus, pour limiter les envois abusifs. Elle
          n&apos;est pas conservée au-delà.
        </p>
      </LegalSection>

      <LegalSection title="Pourquoi et sur quelle base ?">
        <p>
          Ces données servent uniquement à répondre à votre demande (échange sur
          un projet, devis, question). Elles ne sont ni vendues, ni utilisées
          pour de la publicité.
        </p>
        <p>
          La base légale est l&apos;exécution de mesures précontractuelles prises à
          votre demande lorsque vous sollicitez un devis, et notre intérêt
          légitime à répondre aux messages que vous nous adressez dans les
          autres cas.
        </p>
      </LegalSection>

      <LegalSection title="Qui reçoit vos données ?">
        <p>
          Votre message est reçu par l&apos;éditeur du site. Il transite par des
          prestataires techniques qui agissent pour notre compte :
        </p>
        <ul>
          <li>
            <strong>{l.emailProvider}</strong>, service d&apos;envoi d&apos;e-mails qui
            transmet votre message à notre boîte de réception ;
          </li>
          <li>
            les hébergeurs du site et du serveur d&apos;envoi, indiqués dans les{" "}
            <Link href="/mentions-legales">mentions légales</Link> ;
          </li>
          <li>notre service de messagerie, qui stocke les e-mails reçus.</li>
        </ul>
        <p>
          Certains de ces prestataires peuvent traiter des données hors de
          l&apos;Union européenne. Dans ce cas, le transfert doit être encadré par
          les garanties prévues par le RGPD.
        </p>
      </LegalSection>

      <LegalSection title="Combien de temps conservons-nous vos données ?">
        <p>
          Les messages reçus sont conservés <strong>{l.retention}</strong> à
          compter du dernier échange, puis supprimés. Si une collaboration
          démarre, les informations nécessaires à la relation contractuelle sont
          conservées selon les obligations légales applicables.
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Ce site n&apos;utilise ni cookie publicitaire ni outil de mesure
          d&apos;audience. Si cela change, cette page sera mise à jour et votre
          consentement vous sera demandé avant tout dépôt.
        </p>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>
          Vous pouvez demander l&apos;accès à vos données, leur rectification, leur
          effacement, la limitation de leur traitement, ou vous opposer à celui-ci.
          Vous pouvez aussi demander leur portabilité.
        </p>
        <p>
          Pour exercer ces droits, écrivez à <Info value={l.email} />. Si vous
          estimez que vos droits ne sont pas respectés, vous pouvez déposer une
          réclamation auprès de la CNIL (cnil.fr).
        </p>
      </LegalSection>
    </LegalPage>
  );
}