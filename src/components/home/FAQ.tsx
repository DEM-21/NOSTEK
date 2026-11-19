import Image from "next/image";
export default function FAQ() {
  return (
    <>
      {/* VERSION MOBILE — référence 390 px */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="flex w-full flex-col items-start gap-5 bg-[#F8FAFC] p-5 lg:hidden"
      >

        {/* En-tête FAQ */}
        <div className="flex w-full flex-col items-start gap-5">
          {/* Petit titre */}
          <p className="font-sans text-xs leading-5 font-medium text-[#3B82F6]">
            QUESTIONS FRÉQUENTES
          </p>

          {/* Grand titre */}
          <h2
            id="faq-title"
            className="w-full font-heading text-[42px] leading-[50px] font-bold text-black"
          >
            Vos questions,{" "}
            <span className="text-[#2563EB]">nos réponses.</span>
          </h2>

          {/* Description FAQ */}
          <p className="w-full font-sans text-[15px] leading-6 font-normal text-[#475569]">
            Vous avez d&apos;autres questions ? Nous sommes là pour vous aider.
          </p>

          {/* Lien vers toutes les questions */}
          <a
            href="/faq"
            className="inline-flex items-center gap-2 font-sans text-[15px] leading-6 font-semibold text-[#60A5FA] hover:underline"
          >
            Voir toutes les questions

            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>

        </div>

        {/* Accordéon FAQ */}
        <div
          className="flex w-full flex-col overflow-hidden rounded-[14px]"
          aria-label="Questions fréquentes"
        >

          {/* Première question */}
          <details className="group w-full border-b border-[#E2E8F0] py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <span className="font-sans text-xs leading-6 font-medium text-black">
                Combien coûte la création d’un site ?
              </span>

              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 transition-transform group-open:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>

            <p className="pt-3 font-sans text-sm leading-5 text-[#475569]">
              Réponse à définir.
            </p>
          </details>

          {/* Deuxième question */}
          <details className="group w-full border-b border-[#E2E8F0] py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <span className="font-sans text-xs leading-6 font-medium text-black">
                Combien de temps faut-il pour créer un site ?
              </span>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform group-open:rotate-180">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="pt-3 font-sans text-sm leading-5 text-[#475569]">
              Réponse à définir.
            </p>
          </details>

          {/* Troisième question */}
          <details className="group w-full border-b border-[#E2E8F0] py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <span className="font-sans text-xs leading-6 font-medium text-black">
                Est-ce que le site sera adapté au mobile ?
              </span>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform group-open:rotate-180">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="pt-3 font-sans text-sm leading-5 text-[#475569]">
              Réponse à définir.
            </p>
          </details>

          {/* Quatrième question */}
          <details className="group w-full border-b border-[#E2E8F0] py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <span className="font-sans text-xs leading-6 font-medium text-black">
                Est-ce que vous pouvez vous occuper du référencement ?
              </span>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform group-open:rotate-180">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="pt-3 font-sans text-sm leading-5 text-[#475569]">
              Réponse à définir.
            </p>
          </details>

          {/* Cinquième question */}
          <details className="group w-full border-b border-[#E2E8F0] py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <span className="font-sans text-xs leading-6 font-medium text-black">
                Est-ce que vous pouvez assurer la maintenance ?
              </span>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform group-open:rotate-180">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="pt-3 font-sans text-sm leading-5 text-[#475569]">
              Réponse à définir.
            </p>
          </details>

          {/* Sixième question */}
          <details className="group w-full border-b border-[#E2E8F0] py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <span className="font-sans text-xs leading-6 font-medium text-black">
                Est-ce que je pourrai modifier mon site ?
              </span>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform group-open:rotate-180">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="pt-3 font-sans text-sm leading-5 text-[#475569]">
              Réponse à définir.
            </p>
          </details>

          {/* Septième question */}
          <details className="group w-full border-b border-[#E2E8F0] py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <span className="font-sans text-xs leading-6 font-medium text-black">
                Pouvez-vous héberger le site ?
              </span>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform group-open:rotate-180">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="pt-3 font-sans text-sm leading-5 text-[#475569]">
              Réponse à définir.
            </p>
          </details>
        </div>
      </section>





      {/* VERSION PC — référence 1440 px */}
      <section
        className="hidden w-full flex-col items-start gap-10 bg-[#F8FAFC] px-8 py-20 lg:flex xl:px-20"
        aria-labelledby="faq-title-pc"
      >

        {/* En-tête FAQ PC */}
        <div className="flex w-full items-start justify-between gap-10">
          {/* Bloc de gauche */}
          <div className="flex w-[371px] shrink-0 flex-col items-start">
            {/* Petit titre */}
            <p className="font-sans text-[12px] leading-5 font-medium text-[#3B82F6]">
              QUESTIONS FRÉQUENTES
            </p>

            {/* Grand titre */}
            <h2
              id="faq-title-pc"
              className="mt-[21px] font-heading text-[42px] leading-[50px] font-bold text-black"
            >
              Vos questions,{" "}
              <span className="text-[#2563EB]">nos réponses.</span>
            </h2>
          </div>

          {/* Bloc de droite */}
          <div className="flex w-full max-w-[389px] flex-col items-start gap-12 pt-5">
            {/* Description */}
            <p className="font-sans text-[15px] leading-6 font-normal text-[#475569]">
              Vous avez d&apos;autres questions ? Nous sommes là pour vous aider.
            </p>

            {/* Lien */}
            <a
              href="/faq"
              className="inline-flex items-center gap-2 font-sans text-[15px] leading-6 font-semibold text-[#60A5FA] hover:underline"
            >
              Voir toutes les questions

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
          </div>
        </div>

        {/* Contenu FAQ PC : image à gauche, questions à droite */}
        <div className="flex w-full items-start justify-between gap-6 xl:gap-10">

          {/* Colonne image FAQ PC */}
          <div className="flex h-[420px] w-[35%] shrink-0 items-center xl:w-[440px]">
            <div className="relative h-[320px] w-full overflow-hidden rounded-[14px]">
              <Image
                src="/images/faq/image-faq.jpg"
                alt="Espace de travail avec un ordinateur portable"
                fill
                sizes="440px"
                className="object-cover"
              />
            </div>
          </div>


          {/* Colonne accordéon */}
          <div className="flex min-w-0 flex-1 flex-col">

            {/* Accordéon FAQ PC */}
            <div
              className="flex w-full flex-col"
              aria-label="Questions fréquentes"
            >
              {[
                "Combien coûte la création d’un site ?",
                "Combien de temps faut-il pour créer un site ?",
                "Est-ce que le site sera adapté au mobile ?",
                "Est-ce que vous pouvez vous occuper du référencement ?",
                "Est-ce que vous pouvez assurer la maintenance ?",
                "Est-ce que je pourrai modifier mon site ?",
                "Pouvez-vous héberger le site ?",
              ].map((question) => (
                <details
                  key={question}
                  className="group w-full border-b border-[#E2E8F0] py-[16px]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
                    <span className="font-sans text-[15px] leading-6 font-medium text-black">
                      {question}
                    </span>

                    <svg
                      aria-hidden="true"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 transition-transform group-open:rotate-180"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>

                  <p className="pt-3 font-sans text-sm leading-5 text-[#475569]">
                    Réponse à définir.
                  </p>
                </details>
              ))}
            </div>

          </div>
        </div>


      </section>
    </>
  );
}
