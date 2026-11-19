"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  // Gérer la touche Escape et le focus
  useEffect(() => {
    if (!menuOpen) return;

    const firstLink = menuRef.current?.querySelector("a");
    firstLink?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }


  return (
    <>
      {/* VERSION MOBILE */}
      <div className="sticky top-0 z-50 lg:hidden">
        <header className="relative z-50 bg-nostek-dark">

          <div className="flex h-18 w-full items-center justify-between px-7">
            {/* Logo NOSTEK */}
            <Link
              href="/"
              className="flex items-center gap-0.5"
              onClick={closeMenu}
              aria-label="NOSTEK - Accueil"
            >
              <span
                className="h-8 w-8 bg-slate-500"
                aria-hidden="true"
              />

              <span className="font-heading text-xl font-bold text-white">
                NOSTEK
              </span>
            </Link>

            {/* Bouton hamburger */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="flex h-10 w-10 items-center justify-center text-white"
            >
              {menuOpen ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 5L19 19M19 5L5 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 5H21M3 12H21M3 19H21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Navigation mobile */}
          {menuOpen && (
            <nav
              ref={menuRef}
              id="mobile-menu"
              aria-label="Navigation principale"
              className="absolute top-full left-0 w-full border-t border-white/10 bg-nostek-dark px-7 py-6"
            >
              <div className="flex flex-col gap-5">
                <Link
                  href="/#services"
                  onClick={closeMenu}
                  className="text-white"
                >
                  Services
                </Link>

                <Link
                  href="/#realisations"
                  onClick={closeMenu}
                  className="text-white"
                >
                  Réalisations
                </Link>

                <Link
                  href="/#approche"
                  onClick={closeMenu}
                  className="text-white"
                >
                  Notre approche
                </Link>

                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="text-white"
                >
                  Contact
                </Link>
              </div>
            </nav>
          )}

        </header>
      </div>


      {/* VERSION PC */}
      <div className="sticky top-0 z-50 hidden lg:block">
        <header className="h-20 w-full bg-[#0B0F16]">
          <div className="mx-auto grid h-full w-full max-w-[1440px] grid-cols-[250px_1fr_240px] items-center px-20">
            {/* Logo NOSTEK PC */}

            <Link
              href="/"
              className="flex w-fit items-center gap-2"
              aria-label="NOSTEK - Accueil"
            >
              {/* Emplacement du futur logo N */}
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center"
                aria-hidden="true"
              >
                {/* Le logo N sera ajouté ici */}
              </span>

              {/* Nom NOSTEK */}
              <span className="font-heading text-[22px] leading-7 font-bold text-white">
                NOSTEK
              </span>
            </Link>


            {/* Navigation PC */}
            <nav
              aria-label="Navigation principale ordinateur"
              className="flex items-center justify-center whitespace-nowrap"
            >
              {/* Accueil */}
              <Link
                href="/"
                aria-current="page"
                className="relative font-sans text-sm leading-7 font-medium text-[#93C5FD]"
              >
                Accueil
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] w-12 bg-[#2563EB]"
                />
              </Link>

              {/* Services */}
              <Link
                href="/#services"
                className="ml-[10px] font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
              >
                Services
              </Link>

              {/* Réalisation */}
              <Link
                href="/#realisations"
                className="ml-[10px] font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
              >
                Réalisation
              </Link>

              {/* À propos */}
              <Link
                href="/a-propos"
                className="ml-[10px] font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
              >
                À propos
              </Link>

              {/* Blog */}
              <Link
                href="/blog"
                className="ml-[10px] font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
              >
                Blog
              </Link>

              {/* FAQ */}
              <Link
                href="/#faq"
                className="ml-[10px] font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
              >
                FAQ
              </Link>




            </nav>


            {/* Bouton CTA PC */}
            <Link
              href="/contact"
              className="flex h-[52px] w-[240px] items-center justify-between rounded-[25px] bg-[#0088FF] px-[27px] font-sans text-[15px] leading-[18px] font-semibold text-white"
            >
              <span>Demandez un devis</span>

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12H19M13 6L19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

          </div>
        </header>
      </div>

    </>
  );
}
