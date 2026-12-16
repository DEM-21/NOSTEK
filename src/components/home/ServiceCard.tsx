"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowRight, X } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  details: string;
  href: string;
  image: string;
};

// Contour visible quand on navigue au clavier
const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-nostek-blue-deep";

export default function ServiceCard({
  service,
}: {
  service: Service;
}) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const firstFocusable =
      dialog?.querySelector<HTMLElement>(focusableSelector);

    firstFocusable?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }

      if (event.key === "Tab" && dialog) {
        const elements = Array.from(
          dialog.querySelectorAll<HTMLElement>(focusableSelector)
        );

        if (elements.length === 0) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [open]);

  // Contenu visuel de la carte, partagé par le lien (mobile) et le bouton (ordinateur)
  const cardContent = (
    <>
      {/* PHOTO */}
      <div className="relative h-[100px] w-full shrink-0 overflow-hidden bg-blue-50">
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(max-width: 1023px) 300px, 25vw"
          className="object-cover transition-transform duration-500 lg:group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>

      {/* CONTENU */}
      <div className="flex min-h-0 w-full flex-1 flex-col px-4 py-3">
        <h3 className="font-heading text-base font-semibold text-nostek-ink lg:text-sm">
          {service.title}
        </h3>

        <p className="mt-2 line-clamp-2 font-sans text-sm leading-5 text-slate-600 lg:text-[13px] lg:leading-[18px]">
          {service.description}
        </p>
      </div>
    </>
  );

  return (
    <>
      {/* CARTE FERMÉE */}
      <article className="flex h-[220px] w-[297.5px] max-w-full shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-[border-color,box-shadow] duration-300 lg:hover:border-blue-200 lg:hover:shadow-lg">
        {/* Mobile et tablette : la carte est un lien vers la page du service */}
        <Link
          href={service.href}
          aria-label={`Découvrir ${service.title}`}
          className={`group flex h-full w-full flex-col text-left lg:hidden ${focusClass}`}
        >
          {cardContent}
        </Link>

        {/* Ordinateur : la carte ouvre la fenêtre détaillée */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Découvrir ${service.title}`}
          className={`group hidden h-full w-full flex-col text-left lg:flex ${focusClass}`}
        >
          {cardContent}
        </button>
      </article>

      {/* FENÊTRE DÉTAILLÉE */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.2,
            }}
          >
            {/* FOND SOMBRE */}
            <button
              type="button"
              aria-label="Fermer la fenêtre"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-nostek-dark/75 backdrop-blur-sm"
              tabIndex={-1}
            />

            {/* CONTENU DE LA FENÊTRE */}
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: 10,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.3,
              }}
              className="relative z-10 max-h-[90dvh] w-full max-w-[580px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              {/* GRANDE PHOTO */}
              <div className="relative h-[220px] w-full overflow-hidden bg-blue-50 sm:h-[280px]">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 580px"
                  className="object-cover"
                />

                {/* FERMETURE */}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fermer"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-nostek-ink shadow-md"
                >
                  <X size={20} />
                </button>
              </div>

              {/* INFORMATIONS */}
              <div className="flex flex-col gap-4 p-6 sm:p-8">
                <h3
                  id={titleId}
                  className="font-heading text-2xl font-bold text-nostek-ink"
                >
                  {service.title}
                </h3>

                <p className="font-sans text-base leading-7 text-slate-600">
                  {service.details}
                </p>

                <Link
                  href={service.href}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-nostek-blue px-6 font-sans text-sm font-semibold text-white transition-colors hover:bg-nostek-blue-hover"
                >
                  Découvrir ce service
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}