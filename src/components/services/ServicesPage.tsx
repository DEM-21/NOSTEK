import Image from "next/image";
import CTAFinal from "@/components/home/CTAFinal";
import Services from "@/components/home/Services";
import NotreApproche from "@/components/home/NotreApproche";
import HeroTrustBar from "@/components/home/HeroTrustBar";
import Realisations from "@/components/home/Realisations";

export default function ServicesHero() {
    return (
        <main>
            <section className="relative flex min-h-[500px] items-center overflow-hidden">

                {/* Image en arrière-plan */}
                <Image
                    src="/images/services/image-pc-sol.jpg"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />


                {/* Voile sombre pour la lisibilité */}
                <div className="absolute inset-0 bg-[#0B0F16]/60" />


                {/* Contenu Hero Services : mobile et PC */}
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
                        NOS SERVICES
                    </p>

                    {/* Grand titre */}
                    <h1
                        className="max-w-[600px] font-[family-name:var(--font-manrope)] text-[40px] font-bold leading-[46px] text-white sm:text-4xl md:text-[48px] md:leading-[56px] lg:text-5xl xl:text-[56px] xl:leading-[62px]"
                    >
                        Le digital au service de{" "}
                        <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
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
                        Découvrez nos services de création de sites web
                        et nos solutions adaptées à vos besoins.
                    </p>
                </div>

            </section>

            <Services cardsOnly />
            <HeroTrustBar />
            <Realisations />

            <NotreApproche />

            <CTAFinal />

        </main>
    );
}