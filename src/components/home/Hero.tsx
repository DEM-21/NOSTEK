"use client";

import Link from "next/link";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";

const easing = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: easing,
    },
  },
};

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path
        d="M5 12H19M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeroButtons() {
  return (
    <div className="flex w-full flex-col gap-3 sm:max-w-[300px] xl:max-w-none xl:flex-row">
      <Link
        href="/contact"
        className="group flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[25px] bg-gradient-to-r from-nostek-blue to-nostek-blue-light px-5 text-center font-sans text-[15px] font-semibold text-white transition-all duration-300 hover:opacity-90 hover:shadow-[0_8px_30px_rgba(0,136,255,0.22)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nostek-blue xl:w-[260px] xl:justify-between motion-reduce:transition-none"
      >
        <span>Parlons de votre projet</span>
        <ArrowIcon />
      </Link>

      <Link
        href="/realisations"
        className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-nostek-sky/10 px-5 text-center font-sans text-[15px] font-semibold text-white transition-[background-color,transform] duration-300 hover:bg-nostek-sky/20 active:scale-[0.98] xl:w-[240px] motion-reduce:transition-none"
      >
        Voir nos réalisations
      </Link>
    </div>
  );
}

export default function Hero() {
  const reducedMotion = useReducedMotion();

  const entrance = reducedMotion
    ? {
      initial: false as const,
    }
    : {
      initial: "hidden",
      animate: "visible",
    };

  return (

    <section
      aria-label="Présentation de NOSTEK"
      className="relative isolate w-full overflow-hidden bg-nostek-dark text-white md:min-h-[750px]"
    >

      {/* Image de fond : tablette et ordinateur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[url('/images/hero/hero-image.png')] bg-cover bg-center bg-no-repeat md:block"
      />

      {/* Éclairage d'ambiance NOSTEK — sans cercle visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_75%_55%,rgba(0,102,255,0.12)_0%,rgba(0,60,150,0.05)_45%,transparent_100%)] max-md:bg-[radial-gradient(ellipse_75%_35%_at_50%_65%,rgba(0,102,255,0.09)_0%,transparent_100%)]"
        />
      </div>


      {/* Contenu principal */}
      <motion.div
        {...entrance}
        variants={containerVariants}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start gap-5 px-6 py-12 md:gap-6 md:px-10 md:pt-20 md:pb-16 xl:px-[80px] xl:pt-[120px]"
      >
        {/* Petit titre */}
        <motion.p
          variants={reducedMotion ? undefined : itemVariants}
          className="w-full text-left font-sans text-sm leading-6 font-medium uppercase tracking-widest text-nostek-blue md:text-xs md:leading-7"
        >
          CRÉATION DE SITES WEB &amp; SOLUTIONS DIGITALES
        </motion.p>

        {/* Titre principal unique */}
        <motion.h1
          variants={reducedMotion ? undefined : itemVariants}
          className="w-full max-w-[600px] mt-4 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl xl:max-w-[570px]"
        >
          Des sites web qui font grandir{" "}
          <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
            votre activité.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={reducedMotion ? undefined : itemVariants}
          className="w-full max-w-[520px] mt-6 text-left font-sans text-base font-normal leading-[26px] text-muted-foreground sm:text-lg md:max-w-[360px] xl:max-w-[520px]"
        >
          Nous concevons des sites web modernes,
          performants et optimisés pour vous aider
          à attirer plus de clients et à développer
          votre activité en toute sérénité.
        </motion.p>

        {/* Boutons */}
        <motion.div
          variants={reducedMotion ? undefined : itemVariants}
          className="flex w-full justify-start"
        >
          <HeroButtons />
        </motion.div>
      </motion.div>
    </section>
  );
}