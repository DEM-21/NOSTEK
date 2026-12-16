
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigationMobile = [
  { label: "Accueil", href: "/", id: "accueil" },
  { label: "Services", href: "/services", id: "services" },
  {
    label: "Réalisation",
    href: "/realisations",
    id: "realisations",
  },
  { label: "À propos", href: "/a-propos", id: "a-propos" },
  { label: "FAQ", href: "/faq", id: "faq" },
  { label: "Blog", href: "/blog", id: "blog" },
  { label: "Contact", href: "/contact", id: "contact" },
];

const navigationPC = [
  { label: "Accueil", href: "/", id: "accueil" },
  { label: "Services", href: "/services", id: "services" },
  {
    label: "Réalisation",
    href: "/realisations",
    id: "realisations",
  },
  { label: "À propos", href: "/a-propos", id: "a-propos" },
  { label: "Blog", href: "/blog", id: "blog" },
  { label: "FAQ", href: "/faq", id: "faq" },
  { label: "Contact", href: "/contact", id: "contact" },
];

const legalLinks = [
  {
    label: "Mentions légales",
    href: "/mentions-legales",
  },
  {
    label: "Politique de confidentialité",
    href: "/politique-de-confidentialite",
  },
 
  
];

/*
 * Sections de l'accueil suivies pendant le défilement.
 *
 * Les identifiants doivent correspondre aux id présents
 * dans les sections de la page d'accueil.
 */
const homeSections = [
  { id: "services", navId: "services" },
  { id: "faq", navId: "faq" },
];

export default function Footer() {
  const pathname = usePathname();

  const [activeSection, setActiveSection] =
    useState<string>("accueil");

  /*
   * Sur l'accueil, nous détectons la section actuellement
   * visible dans la zone centrale de l'écran.
   *
   * Sur les autres pages, le chemin URL détermine
   * directement le lien actif.
   */
  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    let frame = 0;

    const updateActiveSection = () => {
      const referenceY = window.innerHeight * 0.4;

      let currentSection = "accueil";

      for (const section of homeSections) {
        const element = document.getElementById(section.id);

        if (!element) continue;

        const rect = element.getBoundingClientRect();

        if (
          rect.top <= referenceY &&
          rect.bottom > referenceY
        ) {
          currentSection = section.navId;
          break;
        }
      }

      setActiveSection(currentSection);
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  /*
   * Le lien actif dépend de la page ou de la section.
   */
  const isActive = (id: string) => {
    if (pathname === "/") {
      return activeSection === id;
    }

    return pathname === `/${id}`;
  };

  /*
   * Styles partagés des liens de navigation.
   *
   * Le soulignement est créé par un pseudo-élément.
   * Il apparaît pour le lien actif ou au survol.
   */

  const navLinkClass = (id: string) => {
    const active = isActive(id);

    return [
      "inline-flex min-h-7 items-center",
      "font-sans text-sm leading-7 font-medium",
      "transition-colors duration-300 ease-out",
      "hover:text-[#93C5FD]",
      "active:text-[#60A5FA]",
      "focus-visible:rounded-sm",
      "focus-visible:outline-2",
      "focus-visible:outline-offset-4",
      "focus-visible:outline-[#60A5FA]",
      "motion-reduce:transition-none",

      active
        ? "text-[#93C5FD]"
        : "text-[#CBD5E1]",
    ].join(" ");
  };


  const legalLinkClass =
    "font-sans text-sm leading-7 font-medium text-white " +
    "transition-colors duration-300 " +
    "hover:text-[#93C5FD] active:text-[#60A5FA] " +
    "focus-visible:rounded-sm focus-visible:outline-2 " +
    "focus-visible:outline-offset-4 " +
    "focus-visible:outline-[#60A5FA] " +
    "motion-reduce:transition-none";

  return (
    <>
      {/* VERSION MOBILE — référence 390 px */}
      <footer className="flex w-full flex-col items-start bg-[#0B0F16] p-5 lg:hidden">

        {/* Navigation du footer */}
        <nav
          aria-label="Navigation du pied de page"
          className="w-full pl-5"
        >

          {/* Logo NOSTEK — ORDINATEUR */}
          <Link
            href="/"
            aria-label="NOSTEK - Accueil"
            className="inline-flex shrink-0 items-center focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
          >
            <Image
              src="/images/logo/logo-nostek.svg"
              alt="NOSTEK"
              width={160}
              height={46}
              className="h-10 w-auto"
            />
          </Link>

          {/* Liens de navigation mobile */}
          <div className="mt-2.5 flex flex-col items-start">
            {navigationMobile.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                aria-current={
                  isActive(item.id)
                    ? item.id === "services" ||
                      item.id === "faq"
                      ? "location"
                      : "page"
                    : undefined
                }
                className={navLinkClass(item.id)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Ligne de séparation */}
        <div className="mt-[15px] w-full border-t border-[#263244]" />

        {/* Informations légales */}
        <div className="flex w-full flex-col items-center gap-2.5 px-5 py-[5px]">
          {legalLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={legalLinkClass}
            >
              {item.label}
            </Link>
          ))}

          {/* Copyright */}
          <p className="font-sans text-sm leading-7 font-medium text-white">
            © 2026 NOSTEK.
          </p>

          <p className="font-sans text-sm leading-7 font-medium text-white">
            Tous droits réservés.
          </p>
        </div>
      </footer>

      {/* VERSION PC — référence 1440 px */}
      <footer className="hidden w-full bg-[#0B0F16] lg:block">

        {/* Partie haute du Footer PC */}
        <div className="relative flex h-20 w-full items-center border-b border-[#263244] px-8 xl:px-20 2xl:px-[160px]">


          {/* Logo NOSTEK — MOBILE */}
          <Link
            href="/"
            aria-label="NOSTEK - Accueil"
            className="inline-flex items-center focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
          >
            <Image
              src="/images/logo/logo-nostek.svg"
              alt="NOSTEK"
              width={140}
              height={40}
              className="h-auto w-[140px]"
            />
          </Link>


          {/* Navigation PC */}
          <nav
            aria-label="Navigation du pied de page PC"
            className="absolute left-1/2 flex -translate-x-1/2 items-center gap-4 whitespace-nowrap xl:gap-5"
          >
            {navigationPC.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                aria-current={
                  isActive(item.id)
                    ? item.id === "services" ||
                      item.id === "faq"
                      ? "location"
                      : "page"
                    : undefined
                }
                className={navLinkClass(item.id)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Partie basse du Footer PC */}
        <div className="flex min-h-[100px] w-full items-center justify-between gap-6 px-8 xl:px-20 2xl:px-[160px]">

          {/* Copyright */}
          <p className="shrink-0 font-sans text-sm leading-7 font-medium text-white">
            © 2026 NOSTEK. Tous droits réservés.
          </p>

          {/* Liens légaux */}
          <nav
            aria-label="Informations légales du pied de page"
            className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2"
          >
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={legalLinkClass}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
