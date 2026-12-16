import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type RealisationCardProps = {
  title: string;
  image: string;
  alt: string;
  label?: string; // petite mention sous le titre (ex. "Projet de démonstration")
  href?: string; // lien vers la page du projet (optionnel)
};

export default function RealisationCard({
  title,
  image,
  alt,
  label,
  href
}: RealisationCardProps) {
  return (
    <article className="w-full overflow-hidden rounded-[15px] border border-slate-700 bg-nostek-surface">
      {/* Image du projet : le ratio garde les proportions quelle que soit la largeur */}
      <div className="relative aspect-[308/235] w-full">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 1023px) 420px, 33vw"
          className="object-cover"
        />
      </div>

      {/* Informations du projet */}
      <div className="flex min-h-[95px] flex-col justify-center gap-1 border-t border-white px-[9px] py-3">
        <h3 className="font-heading text-[17px] leading-6 font-semibold text-white">
          {title}
        </h3>
        {label && (
          <p className="font-sans text-sm leading-5 text-blue-400">{label}</p>
        )}
        
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-nostek-blue transition-colors hover:text-nostek-blue-light"
          >
            Visiter le site
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : (
          <span className="text-sm text-nostek-slate">
            Vous êtes sur ce site
          </span>
        )}
      </div>

    </article>
  );
}