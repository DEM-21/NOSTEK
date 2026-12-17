import RealisationCard from "./RealisationCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Project = {
  title: string;
  image: string;
  alt: string;
  label: string;
  href?: string;
};

/*
  ICI LES PROJETS.

  Ce sont des projets de DÉMONSTRATION : NOSTEK n'a pas encore de
  réalisations clients. La mention est affichée sur chaque carte.
  Titres à valider ; remplacez les images par de vraies maquettes
  de vos sites quand elles seront prêtes.
*/
const projects: Project[] = [
  {
    title: "MOREAU — Studio de photographie",
    image: "/images/realisations/mock-moreau.png",
    alt: "Présentation du site web MOREAU, studio de photographie",
    label: "Concept créatif",
    href: "/realisations/moreau",
  },
  {
    title: "FLUIDE — Entreprise de plomberie",
    image: "/images/realisations/mock-plomberie.png",
    alt: "Présentation du site web FLUIDE, Entreprise de plomberie",
    label: "Concept créatif",
    href: "/realisations/fluide",
  },
  {
    title: "NOSTEK — Site professionnel",
    image: "/images/realisations/site-pro.png",
    alt: "Présentation du site professionnel NOSTEK",
    label: "Projet interne",
    href: "/realisations/nostek",
  },
];

export default function Realisations({
  cardsOnly = false,
}: {
  cardsOnly?: boolean;
}) {
  return (
    <section
      id={cardsOnly ? undefined : "realisations"}
      aria-labelledby={cardsOnly ? undefined : "realisations-title"}
      aria-label={cardsOnly ? "Liste des réalisations" : undefined}
      className="w-full bg-nostek-dark px-5 py-10 lg:px-8 xl:px-20"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Textes visibles uniquement sur l'accueil */}
        {!cardsOnly && (
          <>
            {/* Petit titre */}
            <p className="font-sans text-sm leading-5 font-medium uppercase tracking-widest text-nostek-blue lg:text-xs">
              NOS RÉALISATIONS
            </p>

            {/* En-tête : titre à gauche, description à droite sur ordinateur */}
            <div className="mt-4 flex w-full flex-col items-start gap-4 lg:mt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <h2
                id="realisations-title"
                className="w-full font-[family-name:var(--font-manrope)] text-[2rem] font-bold leading-[1.15] tracking-tight text-white sm:text-[2.25rem] lg:max-w-[670px] lg:text-[48px] lg:leading-[58px]" >
                Découvrez ce que nous pouvons{" "}
                Des idées qui prennent vie{" "}
                <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
                  sur le web.
                </span>
              </h2>

              <div className="flex flex-col items-start gap-4 lg:max-w-[360px] lg:shrink-0">
                <p className="font-sans text-[15px] leading-6 text-blue-400">
                  De la conception à la réalisation, découvrez notre
                  approche du design et du développement web à travers
                  des concepts créatifs et des projets concrets.
                </p>

                <Link
                  href="/realisations"
                  className="group inline-flex min-h-11 items-center gap-1.5 font-sans text-[15px] font-semibold text-nostek-slate transition-colors duration-300 ease-out hover:text-blue-400 active:text-nostek-blue-light focus-visible:text-blue-400 motion-reduce:transition-none"
                >
                  Voir toutes les réalisations
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-active:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
                  />
                </Link>
              </div>
            </div>
          </>
        )}

        {/* Liste des projets : une colonne sur mobile, trois sur ordinateur */}
        <ul className="mx-auto mt-8 grid max-w-[420px] gap-3 lg:mt-10 lg:max-w-none lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title}>
              <RealisationCard
                title={project.title}
                image={project.image}
                alt={project.alt}
                label={project.label}
                href={project.href}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}