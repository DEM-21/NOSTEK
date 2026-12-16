
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

const desktopLinks = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Réalisation", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 30);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    menuRef.current?.querySelector("a")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      {/* MOBILE */}
      <div className="sticky top-0 z-50 lg:hidden">
        <motion.header
          animate={{
            backgroundColor: scrolled
              ? "rgba(11,15,22,0.92)"
              : "rgba(11,15,22,1)",
          }}
          transition={{ duration: 0.3 }}
          className="relative z-50 backdrop-blur-xl"
        >
          <div className="flex h-18 w-full items-center justify-between px-7">

            <Link
              href="/"
              className="flex shrink-0 items-center"
              onClick={closeMenu}
              aria-label="NOSTEK - Accueil"
            >
              <Image
                src="/images/logo/logo-nostek.svg"
                alt="NOSTEK"
                width={140}
                height={40}
                priority
                className="h-auto w-[140px]"
              />
            </Link>


            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="flex h-10 w-10 items-center justify-center text-white"
            >
              <motion.svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                animate={{ rotate: menuOpen ? 90 : 0 }}
                transition={{ duration: 0.25 }}
              >
                {menuOpen ? (
                  <path
                    d="M5 5L19 19M19 5L5 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3 5H21M3 12H21M3 19H21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </motion.svg>
            </button>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                ref={menuRef}
                id="mobile-menu"
                aria-label="Navigation principale"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute left-0 top-full w-full overflow-hidden border-t border-white/10 bg-[#0B0F16]/80"
              >
                <div className="flex flex-col gap-5 px-7 py-6">
                  {[
                    { label: "Accueil", href: "/" },
                    { label: "Services", href: "/services" },
                    { label: "Réalisations", href: "/realisations" },
                    { label: "À propos", href: "/a-propos" },
                    { label: "Blog", href: "/blog" },
                    { label: "FAQ", href: "/faq" },
                    { label: "Contact", href: "/contact" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="text-white transition-colors hover:text-[#58ADFF]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.header>
      </div>

      {/* ORDINATEUR */}
      <div className="sticky top-0 z-50 hidden lg:block">
        <motion.header
          animate={{
            backgroundColor: scrolled
              ? "rgba(11,15,22,0.88)"
              : "rgba(11,15,22,1)",
            height: scrolled ? 72 : 80,
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="w-full border-b border-white/5 backdrop-blur-xl"
        >
          <div className="mx-auto grid h-full w-full max-w-[1440px] grid-cols-[250px_1fr_240px] items-center px-20">

            <Link
              href="/"
              className="flex w-fit items-center"
              aria-label="NOSTEK - Accueil"
            >
              <Image
                src="/images/logo/logo-nostek.svg"
                alt="NOSTEK"
                width={160}
                height={46}
                priority // priority active déjà le chargement prioritaire (équivalent ou supérieur à eager pour le LCP)
                style={{ width: '160px', height: 'auto' }}
              />
            </Link>


            <nav
              aria-label="Navigation principale ordinateur"
              className="flex items-center justify-center gap-[10px] whitespace-nowrap"
            >
              {desktopLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.includes("#") &&
                    pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative font-sans text-sm leading-7 font-medium transition-colors duration-300 ${active
                      ? "text-[#93C5FD]"
                      : "text-[#CBD5E1] hover:text-white"
                      }`}
                  >
                    {item.label}

                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#2563EB] transition-transform duration-300 ease-out ${active && item.href !== "/"
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                        }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/contact"
              className="group flex h-[52px] w-[240px] items-center justify-between rounded-[25px] bg-[#0088FF] px-[27px] font-sans text-[15px] leading-[18px] font-semibold text-white transition-all duration-300 hover:bg-[#0074DB] hover:shadow-[0_8px_30px_rgba(0,136,255,0.22)]"
            >
              <span>Demandez un devis</span>

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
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
        </motion.header>
      </div>
    </>
  );
}
