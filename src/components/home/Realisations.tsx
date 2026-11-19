import RealisationCard from "./RealisationCard";

export default function Realisations() {
  return (
    <>
      {/* VERSION MOBILE — référence 390 px */}
      <section
        id="realisations"
        className="flex w-full flex-col items-start gap-10 bg-nostek-dark px-5 py-10 lg:hidden"
        aria-labelledby="realisations-title"
      >
        {/* Petit titre */}
        <p className="font-sans text-xs leading-5 font-medium text-[#60A5FA]">
          NOS RÉALISATIONS
        </p>

        {/* En-tête des réalisations */}
        <div className="flex w-full flex-col items-start gap-2.5">
          {/* Grand titre */}
          <h2
            id="realisations-title"
            className="w-full font-heading text-[42px] leading-[50px] font-bold text-white"
          >
            Des projets concrets, pour des{" "}
            <span className="text-[#3B82F6]">
              résultats réels.
            </span>
          </h2>


          {/* Paragraphe descriptif */}
          <p className="w-full font-sans text-[15px] leading-6 font-normal text-[#60A5FA]">
            Découvrez quelques exemples de sites conçus pour des
            artisans, entreprises et indépendants.
          </p>


          {/* Lien vers toutes les réalisations */}
          <a
            href="/realisations"
            className="
    inline-flex
    items-center
    gap-1.5
    font-sans
    text-[15px]
    font-semibold
    text-[#CBD5E1]
  "
          >
            <span>Voir toutes les réalisations</span>

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>


        </div>


        {/* Liste des projets */}
        <div className="flex w-full flex-col items-center gap-2.5">
          <RealisationCard
            title="Restaurant Le Man"
            image="/images/realisations/image-es1.jpg"
            alt="Ordinateur portable avec un écran coloré"
          />

          <RealisationCard
            title="Restaurant Le Man"
            image="/images/realisations/image-es2.jpg"
            alt="Ordinateur portable posé sur une table en bois"
          />

          <RealisationCard
            title="Restaurant Le Man"
            image="/images/realisations/image-es3.jpg"
            alt="Espace de travail avec un ordinateur sur un bureau blanc"
          />

        </div>
      </section>

      {/* VERSION PC — référence 1440 px */}
      <section
        className="hidden w-full bg-[#0B0F16] px-8 py-10 lg:block xl:px-20"
        aria-labelledby="realisations-title-pc"
      >

        {/* Petit titre PC */}
        <p className="font-sans text-[12px] leading-5 font-medium text-[#60A5FA]">
          NOS RÉALISATIONS
        </p>

        {/* En-tête PC : titre à gauche, description à droite */}
        <div className="mt-10 flex w-full items-center justify-between gap-[10px]">
          {/* Grand titre */}
          <h2
            id="realisations-title-pc"
            className="w-[670px] shrink-0 font-heading text-[42px] leading-[50px] font-bold text-white"
          >
            Des projets concrets, pour des{" "}
            <span className="text-[#3B82F6]">
              résultats réels.
            </span>
          </h2>

          {/* Description et lien */}
          <div className="flex min-w-0 flex-1 flex-col items-start gap-6">
            <p className="font-sans text-[15px] leading-6 text-[#60A5FA]">
              Découvrez quelques exemples de sites conçus pour des artisans,
              entreprises et indépendants.
            </p>

            <a
              href="/realisations"
              className="inline-flex items-center gap-1.5 font-sans text-[15px] font-semibold text-[#CBD5E1]"
            >
              <span>Voir toutes les réalisations</span>

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        {/* Grille des réalisations PC */}
        <div className="mt-10 grid w-full grid-cols-4 gap-[10px] [&>article]:!w-full">
          <RealisationCard
            title="Restaurant Le Man"
            image="/images/realisations/image-es1.jpg"
            alt="Ordinateur portable avec un écran coloré"
          />

          <RealisationCard
            title="Restaurant Le Man"
            image="/images/realisations/image-es2.jpg"
            alt="Ordinateur portable posé sur une table en bois"
          />

          <RealisationCard
            title="Restaurant Le Man"
            image="/images/realisations/image-es3.jpg"
            alt="Espace de travail avec un ordinateur sur un bureau blanc"
          />

          <RealisationCard
            title="Restaurant Le Man"
            image="/images/realisations/image-es1.jpg"
            alt="Ordinateur portable avec un écran coloré"
          />
        </div>


      </section>
    </>
  );
}
