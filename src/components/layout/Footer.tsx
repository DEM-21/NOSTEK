
export default function Footer() {
  return (
    <>
      {/* VERSION MOBILE — référence 390 px */}
      <footer className="flex w-full flex-col items-start bg-[#0B0F16] p-5 lg:hidden">

        {/* Navigation du footer */}
        <nav aria-label="Navigation du pied de page" className="w-full pl-5">
          {/* Logo NOSTEK */}
          <a
            href="/"
            className="font-heading text-[22px] leading-7 font-bold text-white"
          >
            NOSTEK
          </a>

          {/* Liens de navigation */}
          <div className="mt-2.5 flex flex-col items-start">
            {/* Accueil */}
            <a
              href="/"
              aria-current="page"
              className="font-sans text-sm leading-7 font-medium text-[#93C5FD]"
            >
              Accueil
            </a>

            {/* Services */}
            <a
              href="/#services"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              Services
            </a>

            {/* Réalisation */}
            <a
              href="/realisations"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              Réalisation
            </a>

            {/* À propos */}
            <a
              href="/a-propos"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              À propos
            </a>

            {/* FAQ */}
            <a
              href="/#faq"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              FAQ
            </a>

            {/* Blog */}
            <a
              href="/blog"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              Blog
            </a>

            {/* Contact */}
            <a
              href="/contact"
              className="font-sans text-sm leading-6 font-medium text-white"
            >
              Contact
            </a>


          </div>

        </nav>

        {/* Ligne de séparation */}
        <div className="mt-[15px] w-full border-t border-[#263244]" />


        {/* Informations légales */}
        <div className="flex w-full flex-col items-center gap-2.5 px-5 py-[5px]">
          {/* Mentions légales */}
          <a
            href="/mentions-legales"
            className="font-sans text-sm leading-7 font-medium text-white"
          >
            Mentions légales
          </a>

          {/* Politique de confidentialité */}
          <a
            href="/politique-de-confidentialite"
            className="font-sans text-sm leading-7 font-medium text-white"
          >
            Politique de confidentialité
          </a>

          {/* CGV */}
          <a
            href="/cgv"
            className="font-sans text-sm leading-7 font-medium text-white"
          >
            CGV
          </a>

          {/* Cookies */}
          <a
            href="/cookies"
            className="font-sans text-sm leading-7 font-medium text-white"
          >
            Cookies
          </a>

          {/* Copyright */}
          <p className="font-sans text-sm leading-7 font-medium text-white">
            © 2026 NOSTEK.
          </p>

          {/* Tous droits réservés */}
          <p className="font-sans text-sm leading-7 font-medium text-white">
            Tous droits réservés.
          </p>

        </div>


      </footer>

      {/* VERSION PC — référence 1440 px */}
      <footer className="hidden w-full bg-[#0B0F16] lg:block">

        {/* Partie haute du Footer PC */}
        <div className="relative flex h-20 w-full items-center border-b border-[#263244] px-8 xl:px-20 2xl:px-[160px]">

          {/* Logo NOSTEK */}
          <a
            href="/"
            className="shrink-0 font-heading text-[22px] leading-7 font-bold text-white"
          >
            NOSTEK
          </a>

          {/* Navigation PC */}
          <nav
            aria-label="Navigation du pied de page PC"
            className="absolute left-1/2 flex -translate-x-1/2 items-center gap-4 whitespace-nowrap xl:gap-5"
          >
            <a
              href="/"
              aria-current="page"
              className="font-sans text-sm leading-7 font-medium text-[#93C5FD]"
            >
              Accueil
            </a>

            <a
              href="/#services"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              Services
            </a>

            <a
              href="/realisations"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              Réalisation
            </a>

            <a
              href="/a-propos"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              À propos
            </a>

            <a
              href="/blog"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              Blog
            </a>

            <a
              href="/#faq"
              className="font-sans text-sm leading-7 font-medium text-[#CBD5E1]"
            >
              FAQ
            </a>

            <a
              href="/contact"
              className="font-sans text-sm leading-6 font-medium text-white"
            >
              Contact
            </a>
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
            <a
              href="/mentions-legales"
              className="font-sans text-sm leading-7 font-medium text-white"
            >
              Mentions légales
            </a>

            <a
              href="/politique-de-confidentialite"
              className="font-sans text-sm leading-7 font-medium text-white"
            >
              Politique de confidentialité
            </a>

            <a
              href="/cgv"
              className="font-sans text-sm leading-7 font-medium text-white"
            >
              CGV
            </a>

            <a
              href="/cookies"
              className="font-sans text-sm leading-7 font-medium text-white"
            >
              Cookies
            </a>
          </nav>

        </div>


      </footer>
    </>
  );
}
