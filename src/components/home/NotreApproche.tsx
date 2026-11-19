import ApprocheCard from "./ApprocheCard";
import Image from "next/image";



const approcheSteps = [
  {
    number: "01",
    icon: "monitor",
    title: "Écoute & stratégie",
    description:
      "Nous analysons vos besoins, votre activité et vos objectifs.",
  },
  {
    number: "02",
    icon: "palette",
    title: "Titre de l'étape 2",
    description: "Description de l'étape 2.",
  },
  {
    number: "03",
    icon: "code",
    title: "Titre de l'étape 3",
    description: "Description de l'étape 3.",
  },
  {
    number: "04",
    icon: "rocket",
    title: "Titre de l'étape 4",
    description: "Description de l'étape 4.",
  },
] as const;

function ApprocheCardList() {
  return (
    <>
      {approcheSteps.map((step) => (
        <ApprocheCard
          key={step.number}
          number={step.number}
          icon={step.icon}
          title={step.title}
          description={step.description}
        />

      ))}
    </>
  );
}

export default function NotreApproche() {
  return (
    <>
      {/* VERSION MOBILE — référence 390 px */}
      <section
        id="notre-approche"
        className="flex w-full flex-col items-start gap-[25px] bg-[#F8FAFC] px-5 py-12 lg:hidden"
        aria-labelledby="approche-title"
      >

        {/* En-tête de la section */}
        <div className="flex w-full flex-col items-start gap-2.5">
          {/* Petit titre */}
          <p className="font-sans text-xs leading-5 font-medium text-[#3B82F6]">
            NOTRE APPROCHE
          </p>

          {/* Grand titre */}
          <h2
            id="approche-title"
            className="w-full font-heading text-[42px] leading-[50px] font-bold text-black"
          >
            Un processus simple et{" "}
            <span className="text-[#2563EB]">efficace.</span>
          </h2>

          {/* Paragraphe descriptif */}
          <p className="max-w-[325px] font-sans text-[15px] leading-6 font-normal text-black">
            Un accompagnement clair à chaque étape pour un projet sans stress
            et des résultats concrets.
          </p>
        </div>

        {/* Étapes de notre approche */}

        {/* Carrousel infini des étapes */}
        <div className="w-full overflow-hidden">
          <div className="approche-marquee flex w-max">
            {/* Première séquence */}
            <div className="flex shrink-0 gap-6 pr-6">
              <ApprocheCardList />
            </div>

            {/* Copie identique pour la boucle */}
            <div aria-hidden="true" className="flex shrink-0 gap-6 pr-6">
              <ApprocheCardList />
            </div>
          </div>
        </div>

        {/* Photo Notre engagement */}
        <div className="mx-auto h-[350px] w-[350px] max-w-full shrink-0 overflow-hidden rounded-[15px]">
          <Image
            src="/images/approche/image-approche.jpg"
            alt="Espace de travail avec un ordinateur"
            width={350}
            height={350}
            className="h-full w-full object-cover"
          />
        </div>


        {/* Bloc Pourquoi NOSTEK */}
        <div className="flex w-full flex-col items-start gap-5 px-5 py-2.5">
          {/* Petit titre */}
          <p className="font-sans text-xs leading-5 font-medium text-[#3B82F6]">
            Pourquoi NOSTEK
          </p>

          {/* Grand titre */}
          <h2 className="w-full font-heading text-[42px] leading-[50px] font-bold text-black">
            Un partenaire fiable pour votre présence en ligne.
          </h2>

          {/* Paragraphe Pourquoi NOSTEK */}
          <p className="w-full font-sans text-base leading-[26px] font-normal text-[#1F293B]">
            Chaque projet repose sur une collaboration fondée sur l&apos;écoute,
            la transparence et la recherche de résultats concrets. Notre objectif :
            créer un site web qui vous ressemble et qui vous aide réellement à
            développer votre activité.
          </p>


          {/* Lien vers notre approche */}
          <a
            href="#notre-approche"
            className="inline-flex items-center gap-2 font-sans text-[15px] leading-6 font-normal text-[#111B2A] hover:underline"
          >
            En savoir plus sur notre approche.
            <span aria-hidden="true">→</span>
          </a>



        </div>
      </section>

      {/* VERSION PC — référence 1440 px */}
      <section
        className="hidden w-full flex-col items-start gap-[25px] bg-[#F8FAFC] px-8 py-12 lg:flex xl:px-20"
        aria-labelledby="approche-title-pc"
      >

        {/* En-tête PC */}
        <div className="flex w-full items-start justify-between gap-10">
          {/* Bloc titre à gauche */}
          <div className="flex max-w-[447px] flex-col items-start">
            <p className="font-sans text-[12px] leading-5 font-medium text-[#3B82F6]">
              NOTRE APPROCHE
            </p>

            <h2
              id="approche-title-pc"
              className="mt-1 font-heading text-[42px] leading-[50px] font-bold text-black"
            >
              Un processus simple et{" "}
              <span className="text-[#2563EB]">efficace.</span>
            </h2>
          </div>

          {/* Description à droite */}
          <p className="mt-7 w-full max-w-[431px] font-sans text-[15px] leading-6 font-normal text-black">
            Un accompagnement clair à chaque étape pour un projet sans stress
            et des résultats concrets.
          </p>
        </div>

        {/* Les 4 étapes PC — sans animation */}
        <div className="grid w-full grid-cols-4 gap-6 [&>article]:!w-full">
          <ApprocheCardList />
        </div>

        {/* Bloc Pourquoi NOSTEK — PC */}
        <div className="flex w-full items-start gap-0">
          {/* Image à gauche */}
          <div className="relative h-[350px] w-[45%] shrink-0 overflow-hidden rounded-[15px] xl:w-[570px]">
            <Image
              src="/images/approche/image-approche.jpg"
              alt="Espace de travail avec un ordinateur"
              fill
              sizes="570px"
              className="object-cover"
            />
          </div>

          {/* Texte à droite */}
          <div className="flex min-w-0 flex-1 flex-col items-start gap-5 px-5 py-2.5">
            {/* Petit titre */}
            <p className="font-sans text-[12px] leading-5 font-medium text-[#3B82F6]">
              Pourquoi NOSTEK
            </p>

            {/* Grand titre */}
            <h2 className="w-full font-heading text-[30px] leading-[38px] font-bold text-black xl:text-[42px] xl:leading-[50px]">
              Un partenaire fiable pour votre présence en ligne.
            </h2>

            {/* Description */}
            <p className="w-full font-sans text-[16px] leading-[26px] text-[#1F293B]">
              Chaque projet repose sur une collaboration fondée sur l&apos;écoute,
              la transparence et la recherche de résultats concrets. Notre objectif :
              créer un site web qui vous ressemble et qui vous aide réellement à
              développer votre activité.
            </p>

            {/* Lien */}
            <a
              href="#notre-approche"
              className="inline-flex items-center gap-2 font-sans text-[15px] leading-6 text-[#111B2A] hover:underline"
            >
              En savoir plus sur notre approche.
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>



      </section>
    </>
  );
}
