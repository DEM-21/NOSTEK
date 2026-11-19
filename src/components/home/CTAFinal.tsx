export default function CTAFinal() {
  return (
    <>
      {/* VERSION MOBILE — référence 390 px */}
      <section
        id="cta-final"
        aria-labelledby="cta-final-title"
        className="flex w-full flex-col items-start justify-center bg-[#0B0F16] px-5 lg:hidden"
      >
        {/* Contenu du CTA final */}
        <div className="flex w-full flex-col items-start gap-5 px-5 py-5">

          {/* Petit titre */}
          <p className="w-full font-sans text-xs leading-5 font-medium text-[#60A5FA]">
            PRÊT À DONNER VIE À VOTRE PROJET ?
          </p>

          {/* Grand titre */}
          <h2
            id="cta-final-title"
            className="w-full font-heading text-[42px] leading-[50px] font-bold text-white"
          >
            Discutons de votre{" "}
            <span className="text-[#3B82F6]">projet.</span>
          </h2>

          {/* Description */}
          <p className="max-w-[298px] font-sans text-base leading-6 font-normal text-white">
            Un premier échange gratuit et sans engagement pour comprendre
            vos besoins et vous proposer une solution adaptée.
          </p>

          {/* Boutons du CTA final */}
          <div className="flex w-full flex-col items-start gap-[27px]">
            {/* Bouton demander un devis */}
            <a
              href="/contact"
              className="inline-flex h-12 w-[250px] max-w-full items-center justify-between rounded-xl bg-[#0088FF] px-3 font-sans text-sm font-semibold text-white"
            >
              <span>Demander un devis gratuit</span>

              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            {/* Bouton nous contacter */}
            <a
              href="/contact"
              className="inline-flex h-12 w-[150px] items-center justify-center rounded-xl border-[3px] border-white bg-white/5 font-sans text-[15px] leading-[18px] font-semibold text-white hover:bg-white/10"
            >
              Nous contacter
            </a>

          </div>


        </div>
      </section>

      {/* VERSION PC — référence 1440 px */}
      <section

        className="hidden w-full items-center bg-[#0B0F16] px-8 py-8 lg:flex xl:min-h-[313px] xl:px-20 xl:py-0"

        aria-labelledby="cta-final-title-pc"
      >

        {/* Colonne gauche CTA PC */}
        <div className="flex min-w-0 w-1/2 flex-col items-start gap-5 py-5 xl:w-[680px]">

          {/* Petit titre */}
          <p className="font-sans text-xs leading-5 font-medium text-[#60A5FA]">
            PRÊT À DONNER VIE À VOTRE PROJET ?
          </p>

          {/* Grand titre */}
          <h2
            id="cta-final-title-pc"
            className="font-heading text-[32px] leading-[40px] font-bold text-white xl:text-[42px] xl:leading-[50px]"
          >
            Discutons de votre{" "}
            <span className="text-[#3B82F6]">projet.</span>
          </h2>

          {/* Description */}
          <p className="max-w-[514px] font-sans text-base leading-6 text-white">
            Un premier échange gratuit et sans engagement pour comprendre
            vos besoins et vous proposer une solution adaptée.
          </p>

          {/* Boutons CTA PC */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Bouton demander un devis */}
            <a
              href="/contact"
              className="inline-flex h-12 w-[250px] items-center justify-between rounded-xl bg-[#0088FF] px-3 font-sans text-sm font-semibold text-white hover:bg-[#0077E6]"
            >
              <span>Demander un devis gratuit</span>

              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>

            {/* Bouton nous contacter */}
            <a
              href="/contact"
              className="inline-flex h-12 w-[150px] items-center justify-center rounded-xl bg-white/5 font-sans text-[15px] font-semibold text-white hover:bg-white/10"
            >
              Nous contacter
            </a>
          </div>
        </div>

        {/* Colonne droite CTA PC — les 3 avantages */}

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-8 pl-6 xl:gap-[54px] xl:pl-8">

          {[
            "Un premier échange sans engagement",
            "Des conseils adaptés à votre activité",
            "Une proposition claire et personnalisée",
          ].map((avantage) => (
            <div key={avantage} className="flex items-center gap-[14px]">
              {/* Coche bleue */}
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0088FF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m8 12 2.5 2.5L16 9" />
              </svg>

              {/* Texte de l'avantage */}
              <p className="font-sans text-[14px] leading-6 font-medium text-white">
                {avantage}
              </p>
            </div>
          ))}
        </div>


      </section>
    </>
  );
}
