
const argumentsNostek = [
  {
    title: "Un accompagnement clair",
    description: "Du début à la mise en ligne",
    icon: "shield",
  },
  {
    title: "Des solutions adaptées",
    description: "À vos objectifs",
    icon: "settings",
  },
  {
    title: "Un accompagnement clair",
    description: "Du début à la mise en ligne",
    icon: "shield",
  },
];

function ArgumentIcon({ icon }: { icon: string }) {
  if (icon === "settings") {
    return (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#0088FF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2 2-.06-.06A1.7 1.7 0 0 0 15.86 18a1.7 1.7 0 0 0-1.36 1.58V20h-5v-.42A1.7 1.7 0 0 0 8.14 18a1.7 1.7 0 0 0-1.88.34l-.06.06-2-2 .06-.06A1.7 1.7 0 0 0 4.6 14.5 1.7 1.7 0 0 0 3 13.14V10.8a1.7 1.7 0 0 0 1.6-1.36 1.7 1.7 0 0 0-.34-1.88L4.2 7.5l2-2 .06.06A1.7 1.7 0 0 0 8.14 5.9 1.7 1.7 0 0 0 9.5 4.3V4h5v.3a1.7 1.7 0 0 0 1.36 1.6 1.7 1.7 0 0 0 1.88-.34l.06-.06 2 2-.06.06A1.7 1.7 0 0 0 19.4 9.44 1.7 1.7 0 0 0 21 10.8v2.34A1.7 1.7 0 0 0 19.4 15Z" />
      </svg>
    );
  }

  return (
    <svg
      width="36"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0088FF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ArgumentList() {
  return (
    <div className="flex shrink-0">
      {argumentsNostek.map((argument, index) => (
        <div
          key={index}
          className="flex h-25 w-[225px] shrink-0 flex-col items-start gap-2.5 p-2.5"
        >
          <ArgumentIcon icon={argument.icon} />

          <p className="font-sans text-sm leading-[17px] font-medium text-white">
            {argument.title}
          </p>

          <p className="font-sans text-[15px] leading-[18px] text-[#93C5FD]">
            {argument.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function HeroTrustBar() {
  return (
    <section
      className="h-25 w-full overflow-hidden bg-nostek-dark"
      aria-label="Les engagements de NOSTEK"
    >
      <div className="nostek-marquee flex w-max">
        {/* Première séquence */}
        <ArgumentList />

        {/* Copie identique pour la boucle */}
        <div aria-hidden="true">
          <ArgumentList />
        </div>
      </div>
    </section>
  );
}
