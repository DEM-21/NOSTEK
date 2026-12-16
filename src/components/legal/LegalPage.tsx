import type { ReactNode } from "react";

// Mise en page commune aux pages légales : titre, date, contenu
export default function LegalPage({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: ReactNode;
}) {
  return (
    <main>
      <section className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
        <h1 className="font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Dernière mise à jour : {updatedAt}
        </p>
        <div className="mt-10 space-y-10">{children}</div>
      </section>
    </main>
  );
}

// Un bloc de texte avec son sous-titre
export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-[family-name:var(--font-manrope)] text-xl font-semibold">
        {title}
      </h2>
      <div className="mt-3 space-y-3 leading-7 text-muted-foreground [&_a]:text-nostek-blue [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}

// Affiche une valeur. Si elle commence par "À COMPLÉTER", elle est surlignée.
export function Info({ value }: { value: string }) {
  if (value.startsWith("À COMPLÉTER")) {
    return (
      <mark className="rounded bg-amber-200 px-1 text-black">{value}</mark>
    );
  }
  return <>{value}</>;
}
