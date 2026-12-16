"use client";

import Image from "next/image";
import { motion, MotionConfig } from "motion/react";
import {
  Ear,
  Eye,
  Gem,
  Handshake,
  Puzzle,
  Scale,
  Target,
  Telescope,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

import CTAFinal from "@/components/home/CTAFinal";
import NotreApproche from "@/components/home/NotreApproche";

/* Un seul fondu, appliqué à un bloc entier (même principe que la FAQ) */
const fadeIn = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

type InfoItem = { icon: LucideIcon; title: string; text: string };

/* CONTENU : pour modifier un texte, c'est ici */
const values: InfoItem[] = [
  {
    icon: Ear,
    title: "L’écoute",
    text: "Comprendre votre activité, vos besoins et vos ambitions avant de proposer une solution.",
  },
  {
    icon: Eye,
    title: "La transparence",
    text: "Privilégier des échanges clairs, des conseils sincères et des décisions compréhensibles.",
  },
  {
    icon: Gem,
    title: "La qualité",
    text: "Accorder une attention particulière au design, aux performances, à l’accessibilité et aux détails techniques.",
  },
  {
    icon: Handshake,
    title: "L’engagement",
    text: "Aborder chaque projet avec rigueur, implication et respect des engagements définis ensemble.",
  },
];

const differences: InfoItem[] = [
  {
    icon: Puzzle,
    title: "Des solutions adaptées à votre activité",
    text: "Chaque projet est pensé en fonction de vos besoins, de vos objectifs et de votre identité.",
  },
  {
    icon: Scale,
    title: "Un équilibre entre design et performance",
    text: "Une présence digitale doit être aussi agréable à découvrir que simple et efficace à utiliser.",
  },
  {
    icon: Users,
    title: "Un accompagnement de proximité",
    text: "Des échanges directs et une communication claire pour avancer ensemble, en toute confiance.",
  },
  {
    icon: TrendingUp,
    title: "Une conception tournée vers l’avenir",
    text: "Des solutions pensées pour évoluer avec votre activité et accompagner vos futurs besoins.",
  },
];

/* En-tête de section : petit titre + titre principal (réutilisé 4 fois) */
function SectionHeader({
  id,
  eyebrow,
  children,
  dark = false,
}: {
  id: string;
  eyebrow: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-sm font-medium uppercase tracking-widest ${dark ? "text-nostek-sky" : "text-nostek-blue-light"
          }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-black"
          }`}
      >
        {children}
      </h2>
    </div>
  );
}

export default function AproposHero() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        {/* 1. HERO — fond clair */}
        <section
          aria-labelledby="apropos-title"
          className="bg-nostek-light"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
            <motion.div {...fadeIn} className="flex flex-col items-start gap-5">
              <p className="text-sm font-medium uppercase tracking-widest text-nostek-blue">
                À propos de NOSTEK
              </p>
              <h1
                id="apropos-title"
                className="font-[family-name:var(--font-manrope)] text-4xl font-bold leading-tight tracking-tight text-nostek-dark sm:text-5xl lg:text-[56px]">
                Le digital au service de{" "}
                <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
                  vos ambitions.
                </span>
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Nous concevons des sites web qui associent créativité,
                technologie et stratégie pour donner vie à vos projets et
                accompagner le développement de votre activité.
              </p>
            </motion.div>

            <motion.div
              {...fadeIn}
              className="relative h-[280px] overflow-hidden rounded-2xl border border-border md:h-[380px] lg:h-[400px]"
            >
              <Image
                src="/images/services/image-accompagnement.jpg"
                alt="Environnement de conception et de développement web"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* 2. QUI SOMMES-NOUS — fond blanc, 1er paragraphe mis en avant */}
        <section aria-labelledby="qui-title" className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
            <motion.div {...fadeIn}>
              <SectionHeader id="qui-title" eyebrow="Qui sommes-nous">
                Bien plus qu’un site web,{" "}
                <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
                  un partenaire pour votre développement.
                </span>
              </SectionHeader>
            </motion.div>

            <motion.div
              {...fadeIn}
              className="flex flex-col gap-5 text-base leading-7 text-muted-foreground"
            >
              <p className="text-lg font-medium leading-8 text-nostek-ink">
                NOSTEK est né d’une conviction : chaque entreprise mérite une
                présence digitale à la hauteur de ses ambitions.
              </p>
              <p>
                Nous accompagnons les entrepreneurs, artisans, indépendants et
                entreprises dans la création de sites web modernes,
                performants et adaptés à leurs objectifs.
              </p>
              <p>
                Notre approche associe réflexion stratégique, design soigné et
                développement web pour concevoir des solutions qui ont du
                sens, tant pour votre activité que pour vos utilisateurs.
              </p>
              <p>
                Parce que chaque projet est unique, nous privilégions une
                relation de proximité, une communication claire et un
                accompagnement personnalisé à chaque étape.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 3. RAISON D'ÊTRE — section sombre : c'est elle qui crée le contraste */}
        <section aria-labelledby="raison-title" className="bg-nostek-dark">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <motion.div {...fadeIn}>
              <SectionHeader id="raison-title" eyebrow="Notre raison d’être" dark>
                Un digital pensé pour{" "}
                <span className="text-nostek-sky">créer de la valeur.</span>
              </SectionHeader>
            </motion.div>

            <motion.div
              {...fadeIn}
              className="mt-12 grid gap-6 md:grid-cols-2"
            >
              <article className="rounded-2xl border border-white/10 bg-nostek-surface p-6 sm:p-8">
                <Target
                  aria-hidden="true"
                  className="size-7 text-nostek-sky"
                />
                <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                  Notre mission
                </h3>
                <p className="mt-3 text-base leading-7 text-nostek-slate">
                  Rendre le digital accessible, compréhensible et utile aux
                  entreprises en concevant des sites web qui valorisent leur
                  savoir-faire, renforcent leur crédibilité et soutiennent
                  leur développement.
                </p>
              </article>

              <article className="rounded-2xl border border-white/10 bg-nostek-surface p-6 sm:p-8">
                <Telescope
                  aria-hidden="true"
                  className="size-7 text-nostek-sky"
                />
                <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                  Notre vision
                </h3>
                <p className="mt-3 text-base leading-7 text-nostek-slate">
                  Construire un digital plus humain, où la technologie répond
                  à de véritables besoins et où chaque entreprise peut
                  disposer d’une présence en ligne professionnelle, durable et
                  évolutive.
                </p>
              </article>
            </motion.div>
          </div>
        </section>

        {/* 4. VALEURS — fond clair, grille de 4 cartes */}
        <section aria-labelledby="valeurs-title" className="bg-nostek-light">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <motion.div {...fadeIn}>
              <SectionHeader id="valeurs-title" eyebrow="Nos valeurs">
                Des convictions qui guident chacun de{" "}
                <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
                  nos projets.
                </span>
              </SectionHeader>
            </motion.div>

            <motion.ul
              {...fadeIn}
              className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {values.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-6 text-nostek-blue-light"
                  />
                  <h3 className="mt-4 font-heading text-lg font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {text}
                  </p>
                </li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* 5. DIFFÉRENCE — fond blanc, titre à gauche + liste à icônes à droite */}
        <section aria-labelledby="difference-title" className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
            <motion.div {...fadeIn} className="flex flex-col gap-6">
              <SectionHeader
                id="difference-title"
                eyebrow="La différence NOSTEK"
              >
                Votre projet mérite une attention{" "}
                <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
                  particulière.
                </span>
              </SectionHeader>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                Créer un site web ne se résume pas à assembler des pages.
                C’est comprendre votre activité, votre identité et les
                attentes de vos futurs clients pour construire une expérience
                cohérente.
              </p>
            </motion.div>

            <motion.ul {...fadeIn} className="divide-y divide-border">
              {differences.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 py-6 first:pt-0 last:pb-0">
                  <Icon
                    aria-hidden="true"
                    className="mt-1 size-6 shrink-0 text-nostek-blue-light"
                  />
                  <div>
                    <h3 className="font-heading text-lg font-semibold">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </motion.ul>
          </div>
        </section>

        <NotreApproche />
        <CTAFinal />
      </main>
    </MotionConfig>
  );
}