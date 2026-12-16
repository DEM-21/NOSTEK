"use client";
import Link from "next/link";
import ServiceCard, { type Service } from "./ServiceCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ArrowRight } from "lucide-react";

/*
  ICI LES TEXTES ET LES IMAGES.

  Les pages /services/... n'existent pas encore : tous les liens mènent
  donc vers /services. Quand une page de service sera créée, remplacez
  le href de sa carte (par exemple "/services/site-vitrine").
*/

const services: Service[] = [
  {
    title: "Site vitrine",
    description: "Un site professionnel pour présenter votre activité et gagner en visibilité.",
    details:
      "Nous créons des sites vitrines modernes, rapides et adaptés à tous les écrans. Chaque page est pensée pour valoriser votre activité, inspirer confiance et faciliter la prise de contact avec vos futurs clients.",
    href: "/services",
    image: "/images/services/image-jolicodeN.jpg",
  },
  {
    title: "Site e-commerce",
    description: "Une boutique en ligne performante pour vendre vos produits.",
    details:
      "Nous concevons des boutiques en ligne simples à utiliser, avec une présentation soignée des produits, une navigation intuitive et une expérience d'achat adaptée au mobile comme à l'ordinateur.",
    href: "/services",
    image: "/images/services/image-comer.jpg",
  },
  {
    title: "Refonte de site",
    description: "Un site plus moderne, plus efficace et mieux référencé.",
    details:
      "Nous modernisons votre site existant en améliorant son design, sa structure, son ergonomie et ses performances pour offrir une meilleure expérience à vos visiteurs.",
    href: "/services",
    image: "/images/services/image-script.jpg",
  },
  {
    title: "Développement sur mesure",
    description: "Des solutions adaptées à vos besoins spécifiques.",
    details:
      "Nous développons des fonctionnalités et des interfaces personnalisées selon vos objectifs, vos utilisateurs et les particularités de votre activité.",
    href: "/services",
    image: "/images/services/image-jolicode.jpg",
  },

  // Deuxième ligne : TEXTES À VALIDER avant la mise en ligne
  {
    title: "SEO & Visibilité",
    description: "Un site pensé pour être trouvé sur les moteurs de recherche.",
    details:
      "Nous structurons votre site pour qu'il soit bien compris par les moteurs de recherche : titres et descriptions adaptés, adresses claires, images optimisées et bonnes performances. L'objectif est une visibilité durable, sans artifices.",
    href: "/services",
    image: "/images/services/image-activite.jpg",
  },
  {
    title: "Maintenance",
    description: "Un site à jour et fiable, même après sa mise en ligne.",
    details:
      "Nous assurons le suivi de votre site après sa livraison : mises à jour, corrections et petites évolutions, pour qu'il reste fiable, sécurisé et à jour dans la durée.",
    href: "/services",
    image: "/images/services/image-cerf.jpg",
  },
  {
    title: "Hébergement & déploiement",
    description: "La mise en ligne de votre site, sans prise de tête.",
    details:
      "Nous vous accompagnons dans le choix de l'hébergement et du nom de domaine, puis nous mettons votre site en ligne et vérifions que tout fonctionne correctement.",
    href: "/services",
    image: "/images/services/image-hebergement.jpg",
  },
  {
    title: "Accompagnement & conseil",
    description: "Des conseils clairs pour définir et faire évoluer votre projet.",
    details:
      "Nous vous aidons à clarifier vos besoins, vos objectifs et vos priorités, avant, pendant et après la création de votre site.",
    href: "/services",
    image: "/images/services/image-accompagnement.jpg",
  },
];

export default function Services({
  cardsOnly = false,
}: {
  cardsOnly?: boolean;
}) {
  const servicePairs = [];

  for (let i = 0; i < services.length; i += 2) {
    servicePairs.push(services.slice(i, i + 2));
  }

  return (
  <section
    id={cardsOnly ? undefined : "services"}
    aria-label={cardsOnly ? "Nos prestations" : undefined}
    aria-labelledby={cardsOnly ? undefined : "services-title"}
    className="w-full bg-nostek-light px-5 py-8 lg:px-8 xl:px-20"
  >
      <div className="mx-auto max-w-[1280px]">
        {/* EN-TÊTE */}
        {!cardsOnly && (
        <div className="flex flex-col gap-4 p-2.5 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="max-w-[850px]">
            <p className="text-sm font-medium uppercase tracking-widest text-nostek-blue">
              NOS SERVICES
            </p>

            <h2
              id="services-title"
              className="mt-4 font-[family-name:var(--font-manrope)] text-[2rem] leading-[1.15] font-bold tracking-tight text-nostek-ink sm:text-[2.25rem] lg:text-[48px] lg:leading-[58px]"
            >
              Des solutions web complètes pour développer{" "}
              <span className="bg-gradient-to-r from-nostek-blue to-nostek-blue-light bg-clip-text text-transparent">
                votre activité.
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 lg:w-[314px] lg:shrink-0">
            <p className="font-sans text-[15px] leading-6 text-slate-600">
              Chaque projet est unique. Nous vous proposons des solutions
              adaptées à vos besoins, avec un accompagnement de A à Z.
            </p>

            <Link
              href="/services"
              className="group inline-flex items-center gap-2 font-sans text-[15px] text-slate-600 transition-colors hover:text-nostek-blue-deep"
            >
              Découvrir tous nos services
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
        )}

        {/* MOBILE : 2 CARTES PAR ÉCRAN */}
        <div className="mt-6 lg:hidden">
          <Carousel
            opts={{
              align: "start",
              containScroll: "trimSnaps",
            }}
            orientation="horizontal"
            className="mx-auto w-full max-w-[340px]"
          >
            <CarouselContent>
              {servicePairs.map((pair, index) => (
                <CarouselItem key={index} className="basis-full">
                  <div className="flex flex-col items-center gap-3 px-1">
                    {pair.map((service, serviceIndex) => (
                      <ServiceCard
                        key={`${index}-${serviceIndex}`}
                        service={service}
                      />
                    ))}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="mt-5 flex items-center justify-center gap-4">
              <CarouselPrevious
                variant="outline"
                className="static translate-y-0 border-slate-300 bg-white text-nostek-blue-deep"
              />
              <CarouselNext
                variant="outline"
                className="static translate-y-0 border-slate-300 bg-white text-nostek-blue-deep"
              />
            </div>
          </Carousel>
        </div>

        {/* PC : GRILLE 4 × 2 */}
        <div className="mx-auto mt-6 hidden w-full max-w-[1271px] lg:block">
          <div className="grid grid-cols-4 gap-3">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                service={service}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}