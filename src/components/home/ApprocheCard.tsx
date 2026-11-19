
type ApprocheIcon = "monitor" | "palette" | "code" | "rocket";

type ApprocheCardProps = {
  number: string;
  title: string;
  description: string;
  icon: ApprocheIcon;
};

export default function ApprocheCard({
  number,
  title,
  description,
  icon,
}: ApprocheCardProps) {
  return (
    <article className="flex h-[221px] w-[302px] shrink-0 flex-col items-start bg-[#F8FAFC] px-[23px] pt-[14px]">
      {/* Cadre de l'icône */}
      <div className="flex h-11 w-11 items-center justify-center bg-[#EFF6FF]">
        {icon === "monitor" && (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
        )}

        {icon === "palette" && (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <circle cx="8" cy="9" r="1" />
            <circle cx="15" cy="8" r="1" />
            <circle cx="7" cy="15" r="1" />
            <path d="M16 14a2 2 0 1 0 0 4" />
          </svg>
        )}

        {icon === "code" && (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
          </svg>
        )}

        {icon === "rocket" && (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 14c-1 1-1 4-1 4s3 0 4-1l2-2" />
            <path d="M10 14c3-1 7-5 9-11-6 2-10 6-11 9l2 2Z" />
            <circle cx="14" cy="9" r="1" />
            <path d="M7 17l-2 2" />
          </svg>
        )}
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
      <p className="mt-1 max-w-[228px] font-sans text-sm leading-5 font-medium text-[#475569]">
        {description}
      </p>
    </article>
  );
}
