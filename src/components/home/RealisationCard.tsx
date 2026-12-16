import Image from "next/image";

type RealisationCardProps = {
  title: string;
  image: string;
  alt: string;
  label?: string; // petite mention sous le titre (ex. "Projet de démonstration")
};

export default function RealisationCard({
  title,
  image,
  alt,
  label,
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
      </div>
    </article>
  );
}