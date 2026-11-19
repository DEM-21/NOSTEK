import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <>
      {/* VERSION MOBILE */}
      <section
        id="services"
        className="w-full bg-[#F8FAFC] px-5 py-8 lg:hidden"
        aria-labelledby="services-title"
      >
        {/* En-tête de la section */}
        <div className="flex flex-col items-start gap-2.5 p-2.5">
          {/* Petit titre */}
          <p className="font-sans text-xs leading-10 font-medium text-[#2563EB]">
            NOS SERVICES
          </p>

          {/* Grand titre */}
          <h2
            id="services-title"
            className="w-full font-heading text-[40px] leading-[40px] font-extrabold text-[#171B25]"
          >
            Des solutions web complètes pour développer{" "}
            <span className="text-[#2563EB]">
              votre activité.
            </span>
          </h2>

          {/* Paragraphe descriptif */}
          <p className="w-full font-sans text-[15px] leading-5 font-normal text-[#475569]">
            Chaque projet est unique. Nous vous proposons des
            solutions adaptées à vos besoins, avec un
            accompagnement de A à Z.
          </p>

          {/* Lien vers les services */}
          <a
            href="/services"
            className="
            inline-flex
            items-center
            gap-1.5
            font-sans
            text-[15px]
            font-normal
            text-[#475569]
           "
          >
            <span>Découvrir tous nos services</span>

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>

        </div>


        {/* Liste des services */}
        <div className="flex w-full flex-col items-center gap-3">
          <ServiceCard
            title="Site vitrine"
            description="Un site professionnel pour présenter votre activité et gagner en visibilité."
            href="/services/site-vitrine"
            icon="monitor"
          />

          <ServiceCard
            title="Site e-commerce"
            description="Une boutique en ligne performante pour vendre vos produits."
            href="/services/site-ecommerce"
            icon="cart"
          />

          <ServiceCard
            title="Refonte de site"
            description="Un site plus moderne, plus efficace et mieux référencé."
            href="/services/refonte-de-site"
            icon="refresh"
          />

          <ServiceCard
            title="Développement sur mesure"
            description="Des solutions adaptées à vos besoins spécifiques."
            href="/services/developpement-sur-mesure"
            icon="code"
          />
        </div>

      </section>



      {/* VERSION PC */}
      <section
        className="hidden w-full bg-[#F8FAFC] px-8 py-8 xl:px-20 lg:block"
        aria-labelledby="services-title-pc"
      >
        <div className="mx-auto flex max-w-[1280px] items-start justify-between gap-10 p-2.5">
          {/* Titre à gauche */}
          <div className="max-w-[850px]">
            <p className="font-sans text-xs font-medium text-[#2563EB]">
              NOS SERVICES
            </p>

            <h2
              id="services-title-pc"
              className="mt-4 font-heading text-[48px] leading-[58px] font-extrabold text-[#171B25]"
            >
              Des solutions web complètes pour développer{" "}
              <span className="text-[#2563EB]">
                votre activité.
              </span>
            </h2>
          </div>

          {/* Description et lien à droite */}
          <div className="flex w-[314px] shrink-0 flex-col gap-4">
            <p className="font-sans text-[15px] leading-[18px] text-[#475569]">
              Chaque projet est unique. Nous vous proposons des solutions
              adaptées à vos besoins, avec un accompagnement de A à Z.
            </p>

            <a
              href="/services"
              className="font-sans text-[15px] text-[#475569]"
            >
              Découvrir tous nos services
            </a>
          </div>
        </div>



        {/* Grille des services PC : 4 colonnes × 2 lignes */}
        <div className="mx-auto mt-3 w-full max-w-[1271px] p-2.5">
          <div className="grid grid-cols-4 gap-3 [&>article]:!w-full">
            {/* Première ligne */}
            <ServiceCard
              title="Site vitrine"
              description="Un site professionnel pour présenter votre activité et gagner en visibilité."
              href="/services/site-vitrine"
              icon="monitor"
            />

            <ServiceCard
              title="Site e-commerce"
              description="Une boutique en ligne performante pour vendre vos produits."
              href="/services/site-ecommerce"
              icon="cart"
            />

            <ServiceCard
              title="Refonte de site"
              description="Un site plus moderne, plus efficace et mieux référencé."
              href="/services/refonte-de-site"
              icon="refresh"
            />

            <ServiceCard
              title="Développement sur mesure"
              description="Des solutions adaptées à vos besoins spécifiques."
              href="/services/developpement-sur-mesure"
              icon="code"
            />

            {/* Deuxième ligne — contenu provisoire */}
            <ServiceCard
              title="Site vitrine"
              description="Un site professionnel pour présenter votre activité et gagner en visibilité."
              href="/services/site-vitrine"
              icon="monitor"
            />

            <ServiceCard
              title="Site e-commerce"
              description="Une boutique en ligne performante pour vendre vos produits."
              href="/services/site-ecommerce"
              icon="cart"
            />

            <ServiceCard
              title="Refonte de site"
              description="Un site plus moderne, plus efficace et mieux référencé."
              href="/services/refonte-de-site"
              icon="refresh"
            />

            <ServiceCard
              title="Développement sur mesure"
              description="Des solutions adaptées à vos besoins spécifiques."
              href="/services/developpement-sur-mesure"
              icon="code"
            />
          </div>
        </div>


      </section>
    </>
  );
}