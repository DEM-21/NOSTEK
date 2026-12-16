
"use client";
import { Handshake, SlidersHorizontal, Gauge } from "lucide-react";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

type ArgumentIconName = "handshake" | "sliders-horizontal" | "gauge";

type Argument = {
  title: string;
  description: string;
  icon: ArgumentIconName;
};

/* MODIFIE TES 3 MESSAGES ICI */
const argumentsNostek: Argument[] = [
  {
    title: "Un accompagnement clair",
    description: "Du début à la mise en ligne",
    icon: "handshake",
  },
  {
    title: "Des solutions adaptées",
    description: "À vos objectifs",
    icon: "sliders-horizontal",
  },
  {
    title: "Un site performant et optimisé",
    description: "Pour maximiser votre visibilité",
    icon: "gauge",
  },
];

function ArgumentIcon({ icon }: { icon: ArgumentIconName }) {
  if (icon === "handshake") {
    return <Handshake size={36} color="#0088FF" strokeWidth={2} />;
  }

  if (icon === "sliders-horizontal") {
    return <SlidersHorizontal size={36} color="#0088FF" strokeWidth={2} />;
  }

  return <Gauge size={36} color="#0088FF" strokeWidth={2} />;
}
function ArgumentCard({ argument }: { argument: Argument }) {
  return (
    <div className="flex w-[260px] shrink-0 items-center gap-4 px-2 py-3 sm:w-[300px] lg:w-[310px]">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0088FF]/10">
        <ArgumentIcon icon={argument.icon} />
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <p className="font-sans text-sm leading-5 font-semibold text-white">
          {argument.title}
        </p>
        <p className="font-sans text-[13px] leading-5 text-[#93C5FD]">
          {argument.description}
        </p>
      </div>
    </div>
  );
}

export default function HeroTrustBar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % argumentsNostek.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  return (
    <section
      className="w-full overflow-hidden border-y border-white/[0.06] bg-nostek-dark"
      aria-label="Les engagements de NOSTEK"
    >
      {/* MOBILE ET TABLETTE : un message à la fois */}
      <div className="flex min-h-[105px] items-center justify-center px-4 lg:hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeIndex}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: 25 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: -25 }
            }
            transition={{ duration: 0.45, ease: "easeInOut" }}
          >
            <ArgumentCard argument={argumentsNostek[activeIndex]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* PC : défilement continu avec espacement */}
      <div className="hidden min-h-[115px] items-center overflow-hidden lg:flex">
        {reducedMotion ? (
          <div className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-12 px-8">
            {argumentsNostek.map((argument, index) => (
              <ArgumentCard key={index} argument={argument} />
            ))}
          </div>
        ) : (
          <div className="nostek-trust-track flex w-max">
            <div className="nostek-trust-group flex shrink-0 items-center gap-16 pr-16">
              {argumentsNostek.map((argument, index) => (
                <ArgumentCard key={index} argument={argument} />
              ))}
            </div>

            <div
              aria-hidden="true"
              className="nostek-trust-group flex shrink-0 items-center gap-16 pr-16"
            >
              {argumentsNostek.map((argument, index) => (
                <ArgumentCard key={index} argument={argument} />
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .nostek-trust-track {
          animation: nostek-trust-scroll 24s linear infinite;
        }

        @keyframes nostek-trust-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (hover: hover) {
          .nostek-trust-track:hover {
            animation-play-state: paused;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .nostek-trust-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
