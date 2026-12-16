"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Code, Monitor, Palette, Rocket } from "lucide-react";
import ApprocheCard, { type ApprocheStep } from "./ApprocheCard";

/*
  ICI LES ÉTAPES.
  L'étape 01 est celle d'origine. Les étapes 02 à 04 sont des TEXTES
  À VALIDER : corrigez-les pour qu'ils décrivent votre vraie méthode.
*/
const approcheSteps: ApprocheStep[] = [
  {
    number: "01",
    icon: Monitor,
    title: "Écoute & stratégie",
    description:
      "Nous analysons vos besoins, votre activité et vos objectifs.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Design & conception",
    description:
      "Nous dessinons la structure et le design de votre site, adaptés à votre image.",
  },
  {
    number: "03",
    icon: Code,
    title: "Développement",
    description:
      "Nous développons votre site : rapide, adapté à tous les écrans, simple à utiliser.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Mise en ligne & suivi",
    description:
      "Nous mettons votre site en ligne, vérifions que tout fonctionne et restons disponibles.",
  },
];

/* Les cartes, utilisées dans le carrousel mobile */
function ApprocheCardList() {
  return (
    <>
      {approcheSteps.map((step) => (
        <ApprocheCard key={step.number} {...step} />
      ))}
    </>
  );
}

/* Lien animé, utilisé sur mobile et ordinateur */
function ApprocheLink() {
  return (
    <Link
      href="/a-propos"
      className="group inline-flex min-h-11 items-center gap-2 font-sans text-[15px] leading-6 font-normal text-nostek-ink transition-colors duration-300 hover:text-nostek-blue-deep active:text-nostek-blue-deep focus-visible:text-nostek-blue-deep motion-reduce:transition-none"
    >
      En savoir plus sur notre approche.
      <ArrowRight
        size={16}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
      />
    </Link>
  );
}

export default function NotreApproche() {
  const reducedMotion = useReducedMotion();

  const imageAnimation = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.7, ease: "easeOut" as const },
      };

  const textAnimation = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: {
            duration: 0.6,
            delay,
            ease: "easeOut" as const,
          },
        };

  return (
    <section
      id="notre-approche"
      aria-labelledby="approche-title"
      className="flex w-full flex-col items-start gap-6 bg-nostek-light px-5 py-12 lg:gap-[25px] lg:px-8 xl:px-20"
    >
      {/* EN-TÊTE */}
      <div className="flex w-full flex-col items-start gap-2.5 lg:flex-row lg:justify-between lg:gap-10">
        <div className="flex flex-col items-start gap-2.5 lg:max-w-[560px] lg:gap-1">
          <motion.p
            {...textAnimation(0)}
            className="font-sans text-sm leading-5 font-medium uppercase tracking-widest text-nostek-blue lg:text-xs" >
            NOTRE APPROCHE
          </motion.p>

          <motion.h2
            {...textAnimation(0.15)}
            id="approche-title"
            className="w-full font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-black sm:text-4xl lg:mt-1 lg:text-5xl" >
            Un processus simple et{" "}
            <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
              efficace.
            </span>
          </motion.h2>
        </div>

        <motion.p
          {...textAnimation(0.3)}
          className="max-w-[325px] font-sans text-[15px] leading-6 font-normal text-black lg:mt-7 lg:max-w-[431px]"
        >
          Un accompagnement clair à chaque étape pour un projet sans stress et
          des résultats concrets.
        </motion.p>
      </div>

      {/* ÉTAPES : carrousel qui défile sur mobile et tablette */}
      <div className="w-full overflow-hidden lg:hidden">
        <div className="approche-marquee flex w-max">
          <div className="flex shrink-0 gap-6 pr-6">
            <ApprocheCardList />
          </div>

          <div aria-hidden="true" className="flex shrink-0 gap-6 pr-6">
            <ApprocheCardList />
          </div>
        </div>
      </div>

      {/* ÉTAPES : grille de quatre sur ordinateur, apparition successive */}
      <div className="hidden w-full grid-cols-4 gap-6 lg:grid">
        {approcheSteps.map((step, index) => (
          <motion.div
            key={step.number}
            {...textAnimation(index * 0.12)}
            className="min-w-0"
          >
            <ApprocheCard {...step} />
          </motion.div>
        ))}
      </div>

      {/* POURQUOI NOSTEK : image puis texte (côte à côte sur ordinateur) */}
      <div className="flex w-full flex-col items-start gap-6 lg:flex-row lg:gap-0">
        <motion.div
          {...imageAnimation}
          className="group relative h-[350px] w-full max-w-[350px] shrink-0 self-center overflow-hidden rounded-[15px] lg:w-[45%] lg:max-w-none lg:self-start xl:w-[570px]"
        >
          <Image
            src="/images/approche/image-approche.jpg"
            alt="Espace de travail avec un ordinateur"
            fill
            sizes="(min-width: 1280px) 570px, (min-width: 1024px) 45vw, 350px"
            className="object-cover transition-transform duration-700 ease-out motion-reduce:transition-none motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
          />
        </motion.div>

        <div className="flex w-full min-w-0 flex-col items-start gap-5 py-2.5 lg:flex-1 lg:px-5">
          <motion.p
            {...textAnimation(0.15)}
            className="font-sans text-sm leading-5 font-medium uppercase tracking-widest text-nostek-blue lg:text-xs"
          >
            POURQUOI NOSTEK
          </motion.p>

          <motion.h2
            {...textAnimation(0.3)}
            className="w-full font-heading text-[1.75rem] leading-[1.2] font-extrabold tracking-tight text-black sm:text-[2rem] lg:text-[30px] lg:leading-[38px] xl:text-[42px] xl:leading-[50px]"
          >
            Un partenaire fiable pour votre présence en ligne.
          </motion.h2>

          <motion.p
            {...textAnimation(0.5)}
            className="w-full font-sans text-base leading-[26px] text-slate-800"
          >
            Chaque projet repose sur une collaboration fondée sur
            l&apos;écoute, la transparence et la recherche de résultats
            concrets. Notre objectif : créer un site web qui vous ressemble et
            qui vous aide réellement à développer votre activité.
          </motion.p>

          <motion.div {...textAnimation(0.7)}>
            <ApprocheLink />
          </motion.div>
        </div>
      </div>
    </section>
  );
}