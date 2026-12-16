import type { LucideIcon } from "lucide-react";

export type ApprocheStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon; // composant d'icône, choisi dans NotreApproche.tsx
};

export default function ApprocheCard({
  number,
  title,
  description,
  icon: Icon,
}: ApprocheStep) {
  return (
    <article className="flex h-[221px] w-[302px] shrink-0 flex-col items-start bg-nostek-light px-[23px] pt-[14px] lg:w-full">
      {/* Cadre de l'icône */}
      <div className="flex h-11 w-11 items-center justify-center bg-blue-50">
        <Icon
          aria-hidden="true"
          strokeWidth={2}
          className="size-6 text-nostek-blue-light"
        />
      </div>

      {/* Numéro */}
      <span className="mt-[9px] font-sans text-sm leading-5 font-medium text-black">
        {number}
      </span>

      {/* Titre */}
      <h3 className="font-heading text-[17px] leading-5 font-semibold text-black">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-1 max-w-[228px] font-sans text-sm leading-5 font-medium text-slate-600">
        {description}
      </p>
    </article>
  );
}