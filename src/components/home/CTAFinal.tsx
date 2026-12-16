"use client";

import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const avantages = [
  "Un premier échange sans engagement",
  "Des conseils adaptés à votre activité",
  "Une proposition claire et personnalisée",
];

/* Même fondu que la FAQ et la page À propos */
const fadeIn = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

export default function CTAFinal() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="cta-final"
        aria-labelledby="cta-final-title"
        className="bg-nostek-dark"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          {/* Textes et boutons */}
          <motion.div {...fadeIn} className="flex flex-col items-start gap-5">
            <p className="text-sm font-medium uppercase tracking-widest text-nostek-sky">
              Prêt à donner vie à votre projet ?
            </p>

            <h2
              id="cta-final-title"
              className="font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[50px]"
            >
              Discutons de votre{" "}
              <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
                projet.
              </span>
            </h2>

            <p className="max-w-lg text-base leading-7 text-nostek-slate">
              Un premier échange gratuit et sans engagement pour comprendre
              vos besoins et vous proposer une solution adaptée.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex h-12 items-center gap-3 rounded-xl bg-nostek-blue px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-nostek-blue-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nostek-sky motion-reduce:transition-none"
              >
                Demander un devis gratuit
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-xl border border-white/30 px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nostek-sky motion-reduce:transition-none"
              >
                Nous contacter
              </Link>
            </div>
          </motion.div>

          {/* Trois avantages : visibles sur ordinateur seulement, comme avant */}
          <motion.ul {...fadeIn} className="hidden flex-col gap-8 lg:flex">
            {avantages.map((avantage) => (
              <li key={avantage} className="flex items-center gap-3.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="size-6 shrink-0 text-nostek-blue"
                />
                <span className="text-sm font-medium text-white">
                  {avantage}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}