import Hero from "@/components/home/Hero";
import HeroTrustBar from "@/components/home/HeroTrustBar";
import Services from "@/components/home/Services";
import Realisations from "@/components/home/Realisations";
import NotreApproche from "@/components/home/NotreApproche";
import FAQ from "@/components/home/FAQ";
import CTAFinal from "@/components/home/CTAFinal";



export default function Home() {
  return (
    <>
     
      <main>
        <Hero />
        <HeroTrustBar />
        <Services />
        <Realisations />
        <NotreApproche />
        <FAQ />
        <CTAFinal />
      </main>

     
    </>
  );
}
