"use client";

import { motion, MotionConfig, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";

type ContactLink = {
  label: string;
  description: string;
  href: string;
};

const contactLinks: ContactLink[] = [
  {
    label: "E-mail",
    description: "Écrivez-nous directement.",
    href: "mailto:VOTRE-EMAIL@exemple.com", // À REMPLACER
  },
  {
    label: "Téléphone",
    description: "Appelez-nous directement 0625646565.",
    href: `tel:+33123456789`, // À REMPLACER
  },
  {
    label: "Whatsapp",
    description: "Cliquez pour envoyer un message.",
    href: `https://wa.me/33123456789`, // À REMPLACER
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ContactSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden">
        {/* Un seul halo, dans le bleu de la marque */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-nostek-blue/10 blur-3xl"
        />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative mx-auto max-w-6xl px-6 py-20 sm:py-24"
        >
          <motion.p
            variants={item}
            className="text-sm font-medium uppercase tracking-widest text-nostek-blue"
          >
            Contact
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Parlons de{" "}
            <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
              votre projet
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg"
          >
            Racontez-nous votre idée ou demandez un devis. Vous pouvez aussi
            nous joindre directement par les canaux ci-contre.
          </motion.p>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:items-start">
            {/* Bloc 1 : canaux directs */}
            <motion.div variants={item}>
              <h2 className="mb-4 font-[family-name:var(--font-manrope)] text-lg font-semibold">
                Nous joindre directement
              </h2>
              <ul className="space-y-3">
                {contactLinks.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(isExternal && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className="group flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-nostek-blue/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nostek-blue"
                      >
                        <span>
                          <span className="block font-[family-name:var(--font-manrope)] text-lg font-semibold">
                            {link.label}
                          </span>
                          <span className="mt-1 block text-sm text-muted-foreground">
                            {link.description}
                          </span>
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-5 shrink-0 text-nostek-blue transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            {/* Bloc 2 : formulaire */}
            <motion.div
              variants={item}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <ContactForm />
            </motion.div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}