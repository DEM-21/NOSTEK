export default function Hero() {
  return (
    <>
      {/* VERSION MOBILE */}
      <div className="md:hidden">
        <section
          className="
        flex
        h-auto
        w-full
        flex-col
        items-center
        gap-[20px]
        bg-nostek-dark
        p-[30px]
      "
          aria-label="Présentation de NOSTEK"
        >
          {/* Texte d'introduction */}
          <p className="w-full text-center font-sans text-xs leading-7 font-medium text-[#93C5FD]">
            CRÉATION DE SITES WEB &amp; SOLUTIONS DIGITALES
          </p>

          {/* Titre principal */}
          <h1 className="w-full font-heading text-[2.5rem] leading-10 font-extrabold text-white">
            Des sites web qui font grandir{" "}
            <span className="text-[#3B82F6]">
              votre activité.
            </span>
          </h1>


          {/* Paragraphe descriptif */}
          <p className="w-full text-left font-sans text-base leading-[1.625rem] font-normal text-[#CBD5E1]">
            Nous concevons des sites web modernes, performants et
            optimisés pour vous aider à attirer plus de clients et
            à développer votre activité en toute sérénité.
          </p>


          {/* Groupe des deux boutons CTA */}
          <div className="flex w-60 flex-col gap-3">
            {/* Bouton principal */}
            <a
              href="/#contact"
              className="
      flex
      h-13
      w-full
      items-center
      justify-center
      gap-3
      rounded-[25px]
      bg-nostek-blue
      font-sans
      text-[15px]
      font-semibold
      text-white
    "
            >
              <span>Parlons de votre projet</span>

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
            </a>

            {/* Bouton secondaire */}
            <a
              href="/#realisations"
              className="
      flex
      h-13
      w-full
      items-center
      justify-center
      rounded-full
      bg-[#93C5FD]/10
      font-sans
      text-[15px]
      font-semibold
      text-white
    "
            >
              Voir nos réalisations
            </a>
          </div>

        </section>
      </div>


      {/* VERSION TABLETTE */}
      <section
        className="relative hidden min-h-[750px] w-full overflow-hidden bg-[#0B0F16] md:block xl:hidden"
        aria-label="Présentation de NOSTEK"
      >
        {/* Image unique en arrière-plan */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[url('/images/hero/hero-image.png')] bg-cover bg-center bg-no-repeat"
        />

        {/* Contenu tablette */}
        <div className="relative z-10 flex max-w-[700px] flex-col items-start gap-6 px-10 pt-20 pb-16">
          {/* Petit titre */}
          <p className="font-sans text-xs leading-7 font-medium text-[#93C5FD]">
            CRÉATION DE SITES WEB &amp; SOLUTIONS DIGITALES
          </p>

          {/* Titre principal */}
          <h1 className="max-w-[600px] font-heading text-[48px] leading-[56px] font-extrabold text-white">
            Des sites web qui font grandir{" "}
            <span className="text-[#3B82F6]">
              votre activité.
            </span>
          </h1>


          {/* Description tablette sur 4 à 5 lignes */}
          <p className="w-full max-w-[360px] font-sans text-base leading-[26px] font-normal text-[#CBD5E1]">
            Nous concevons des sites web modernes, performants et optimisés
            pour vous aider à attirer plus de clients et à développer votre
            activité en toute sérénité.
          </p>


          {/* Boutons empilés */}
          <div className="flex w-[240px] flex-col gap-3">
            <a
              href="/#contact"
              className="flex h-[52px] w-full items-center justify-between rounded-[25px] bg-[#0088FF] px-[27px] font-sans text-[15px] font-semibold text-white"
            >
              <span>Parlons de votre projet</span>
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
            </a>

            <a
              href="/#realisations"
              className="flex h-[52px] w-full items-center justify-center rounded-full bg-[#93C5FD]/10 font-sans text-[15px] font-semibold text-white"
            >
              Voir nos réalisations
            </a>
          </div>
        </div>
      </section>





      {/* VERSION PC */}
      <section
        className="relative hidden h-[750px] w-full overflow-hidden bg-[#0B0F16] xl:block"
        aria-label="Présentation de NOSTEK"
      >

        {/* Image de fond du Hero PC */}
        <div
          aria-hidden="true"
          className="
          pointer-events-none
          absolute
          inset-0
          bg-[url('/images/hero/hero-image.png')]
          bg-center
          bg-no-repeat
          bg-cover
          "
        />

        {/* Contenu du Hero PC */}
        <div className="absolute top-[120px] left-[80px] z-10 flex w-[570px] flex-col items-start">
          {/* Petit titre bleu */}
          <p className="font-sans text-xs leading-7 font-medium text-[#93C5FD]">
            CRÉATION DE SITES WEB &amp; SOLUTIONS DIGITALES
          </p>

          {/* Grand titre PC */}
          <h1 className="mt-6 w-[500px] font-heading text-[56px] leading-[62px] font-extrabold text-white">
            Des sites web
            <br />
            qui font grandir
            <br />
            <span className="text-[#3B82F6]">
              votre activité.
            </span>
          </h1>

          {/* Description du Hero PC */}
          <p className="mt-6 w-[520px] font-sans text-[16px] leading-[26px] font-normal text-[#CBD5E1]">
            Nous concevons des sites web modernes, performants et optimisés
            pour vous aider à attirer plus de clients et à développer votre
            activité en toute sérénité.
          </p>

          {/* Boutons du Hero PC */}
          <div className="mt-6 flex items-center gap-3">
            {/* Bouton principal */}
            <a
              href="/#contact"
              className="flex h-[52px] w-[240px] items-center justify-between rounded-[25px] bg-[#0088FF] px-[27px] font-sans text-[15px] font-semibold text-white"
            >
              <span>Parlons de votre projet</span>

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
            </a>

            {/* Bouton secondaire */}
            <a
              href="/#realisations"
              className="flex h-[52px] w-[240px] items-center justify-center rounded-full bg-[#93C5FD]/10 font-sans text-[15px] font-semibold text-white"
            >
              Voir nos réalisations
            </a>
          </div>



        </div>
      </section>
    </>
  );
}