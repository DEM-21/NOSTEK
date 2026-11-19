
type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  icon: "monitor" | "cart" | "refresh" | "code";
};

export default function ServiceCard({
  title,
  description,
  href,
  icon,
}: ServiceCardProps) {
  return (
    <article className="flex h-55 w-[297.5px] flex-col items-start border border-[#E2E8F0] bg-white px-5 py-2.5">
      {/* Icône */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EFF6FF]">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {icon === "monitor" && (
            <>
              <rect x="3" y="3" width="18" height="14" rx="1" />
              <path d="M9 21h6M12 17v4" />
            </>
          )}

          {icon === "cart" && (
            <>
              <circle cx="9" cy="20" r="1" />
              <circle cx="19" cy="20" r="1" />
              <path d="M2 3h2l3 13h12l3-9H5" />
            </>
          )}

          {icon === "refresh" && (
            <>
              <path d="M20 7v5h-5" />
              <path d="M4 17v-5h5" />
              <path d="M5.5 9A7 7 0 0 1 18 6l2 1" />
              <path d="M18.5 15A7 7 0 0 1 6 18l-2-1" />
            </>
          )}

          {icon === "code" && (
            <>
              <path d="m8 7-5 5 5 5" />
              <path d="m16 7 5 5-5 5" />
              <path d="m14 4-4 16" />
            </>
          )}
        </svg>
      </div>

      {/* Titre */}
      <h3 className="mt-2.5 font-heading text-sm font-semibold text-black">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-3 font-sans text-sm leading-[21px] text-[#1F293B]">
        {description}
      </p>

      {/* Lien */}
      <a
        href={href}
        className="mt-2.5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#2563EB]"
      >
        En savoir plus

        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </a>
    </article>
  );
}
