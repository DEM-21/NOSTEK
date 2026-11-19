
import Image from "next/image";

type RealisationCardProps = {
  title: string;
  image: string;
  alt: string;
};

export default function RealisationCard({
  title,
  image,
  alt,
}: RealisationCardProps) {
  return (
    <article className="h-[330px] w-[308px] overflow-hidden rounded-[15px] border border-[#334155] bg-[#111B2A]">
      {/* Image du projet */}
      <div className="relative h-[235px] w-full">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="308px"
          className="object-cover"
        />
      </div>

      {/* Informations du projet */}
      <div className="flex h-[95px] items-center border-t border-white px-[9px]">
        <h3 className="font-heading text-[17px] leading-6 font-semibold text-white">
          {title}
        </h3>
      </div>
    </article>
  );
}
