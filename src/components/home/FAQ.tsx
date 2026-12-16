"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { faqItems } from "@/lib/faq";


/* Un seul fondu, appliqué à un bloc entier (pas élément par élément) */
const fadeIn = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

export default function FAQ() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="bg-nostek-light"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          {/* EN-TÊTE */}
          <motion.div {...fadeIn} className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-nostek-blue">
              Questions fréquentes
            </p>

            <h2
              id="faq-title"
              className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-5xl"
            >
              Vos questions,{" "}
              <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
                nos réponses.
              </span>
            </h2>

            <p className="mt-6 text-base text-muted-foreground sm:text-lg">
              Vous avez d&apos;autres questions ? Nous sommes là pour vous
              aider.
            </p>

            <Link
              href="/faq"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-nostek-blue-light underline-offset-4 hover:underline focus-visible:underline"
            >
              Voir toutes les questions
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>

          {/* CONTENU : image (ordinateur seulement) + accordéon */}
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:items-start">
            <motion.div
              {...fadeIn}
              className="relative hidden h-80 overflow-hidden rounded-2xl border border-border lg:block"
            >
              <Image
                src="/images/faq/image-faq.jpg"
                alt="Espace de travail avec un ordinateur portable"
                fill
                sizes="(min-width: 1024px) 40vw, 0px"
                className="object-cover"
              />
            </motion.div>

            <motion.ul {...fadeIn} className="space-y-3">
              {faqItems.map(({ question, answer }) => (
                <li key={question}>
                  <details className="group rounded-2xl border border-border bg-card ">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nostek-blue [&::-webkit-details-marker]:hidden">
                      <span className="font-heading text-base font-semibold">
                        {question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className="size-5 shrink-0 text-nostek-blue-deep transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
                      />
                    </summary>

                    <div className="px-5 pb-5 motion-safe:animate-[faq-answer-in_300ms_ease-out]">
                      <p className="text-sm text-muted-foreground">
                        {answer}
                      </p>
                    </div>
                  </details>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}