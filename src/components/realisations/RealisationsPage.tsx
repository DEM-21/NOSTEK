
import CTAFinal from "@/components/home/CTAFinal";
import HeroTrustBar from "@/components/home/HeroTrustBar";
import Realisations from "@/components/home/Realisations";
import NotreApproche from "@/components/home/NotreApproche";

import Image from "next/image";

export default function RealisationsHero() {
  return (
    <main>
      {/* HERO RÉALISATIONS */}
      <section
        aria-labelledby="realisations-title"
        className="relative flex min-h-[500px] items-center overflow-hidden"
      >
        {/* Image en arrière-plan */}
        <Image
          src="/images/services/image-accompagnement.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Voile sombre pour la lisibilité */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B0F16]/60"
        />

        {/* Contenu Hero Réalisations : mobile et PC */}
        <div
          className="
            relative z-10
            mx-auto flex w-full max-w-[1440px]
            flex-col items-start
            gap-5
            px-[30px] py-12
            md:gap-6 md:px-10 md:py-20
            xl:px-[80px]
          "
        >
          {/* Petit titre */}
          <p
            className="
              font-sans text-xs font-medium
              leading-7 text-nostek-blue uppercase tracking-widest
            "
          >
            NOS RÉALISATIONS
          </p>

          {/* Grand titre */}
          <h1
            id="realisations-title"
            className="
              max-w-[600px]
              font-[family-name:var(--font-manrope)] font-bold text-white
              text-3xl leading-[46px]
              md:text-[48px] md:leading-[56px]
              xl:text-[56px] xl:leading-[62px]
            "
          >
            Des projets qui donnent vie à{" "}
            <span className="text-[#3B82F6]">
              vos ambitions.
            </span>
          </h1>

          {/* Description */}
          <p
            className="
              max-w-[520px]
              font-sans text-base font-normal
              leading-[26px] text-[#CBD5E1]
            "
          >
            Découvrez nos réalisations et les solutions
            digitales que nous imaginons pour accompagner
            chaque projet.
          </p>
        </div>
      </section>

      {/* Les réalisations viendront ici */}
      <Realisations cardsOnly/>
      <HeroTrustBar />
      <NotreApproche/>
      <CTAFinal/>
    </main>
  );
}
