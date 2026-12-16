"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

// Adresse du backend (définie dans .env.local du site)
const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "") ||
  (process.env.NODE_ENV === "development" ? "http://localhost:4000" : undefined);

type RequestType = "projet" | "devis" | "question";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  type: RequestType;
  budget: string;
  deadline: string;
  message: string;
  website: string; // champ piège anti-spam
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  type: "projet",
  budget: "",
  deadline: "",
  message: "",
  website: "",
};

const requestTypes: { value: RequestType; label: string }[] = [
  { value: "projet", label: "Parler de mon projet" },
  { value: "devis", label: "Demander un devis" },
  { value: "question", label: "Poser une question" },
];

// Vérifie les champs et renvoie les erreurs trouvées
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Indiquez votre nom.";
  }
  if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Indiquez une adresse e-mail valide.";
  }
  if (values.message.trim().length < 20) {
    errors.message = "Décrivez votre demande en quelques phrases (20 caractères minimum).";
  }
  if (values.type === "devis" && !values.budget) {
    errors.budget = "Choisissez une fourchette de budget.";
  }
  return errors;
}

// Classes communes à tous les champs
const fieldClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-nostek-blue focus:ring-2 focus:ring-nostek-blue/30 aria-[invalid=true]:border-destructive";

// Petit composant : label + champ + message d'erreur
function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
        {optional && (
          <span className="ml-1 font-normal text-muted-foreground">(facultatif)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [serverError, setServerError] = useState("");

  // Met à jour un seul champ sans toucher aux autres
  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    // Efface l'erreur du champ dès que l'utilisateur le corrige
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // empêche le rechargement de la page

    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    if (!API_URL) {
      setServerError("Le formulaire est temporairement indisponible. Écrivez-nous directement par e-mail.");
      return;
    }

    setIsSending(true);
    setServerError("");

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.status === 429) {
        setServerError("Trop de demandes envoyées. Réessayez dans un moment.");
        return;
      }
      if (!response.ok) {
        throw new Error(`Erreur serveur ${response.status}`);
      }

      setIsSent(true);
    } catch {
      setServerError(
        "L'envoi a échoué. Réessayez dans un instant ou écrivez-nous directement par e-mail."
      );
    } finally {
      setIsSending(false);
    }
  }

  if (isSent) {
    return (
      <div role="status" className="py-10 text-center">
        <CheckCircle2 className="mx-auto size-12 text-nostek-blue" aria-hidden="true" />
        <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-2xl font-semibold">
          Merci, {values.name.split(" ")[0]} !
        </h2>
        <p className="mt-2 text-muted-foreground">
          Votre demande a bien été prise en compte.
        </p>
      </div>
    );
  }

  return (
    // noValidate : on utilise notre propre validation, plus claire que celle du navigateur
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Partie 1 : coordonnées */}
      <fieldset className="space-y-4">
        <legend className="mb-4 font-[family-name:var(--font-manrope)] text-lg font-semibold">
          <span className="mr-2 text-nostek-blue">01</span>Vos coordonnées
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="name" label="Nom" error={errors.name}>
            <input
              id="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={fieldClass}
            />
          </Field>

          <Field id="email" label="E-mail" error={errors.email}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={fieldClass}
            />
          </Field>

          <Field id="phone" label="Téléphone" optional>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
              className={fieldClass}
            />
          </Field>

          <Field id="company" label="Entreprise" optional>
            <input
              id="company"
              type="text"
              autoComplete="organization"
              value={values.company}
              onChange={(e) => update("company", e.target.value)}
              className={fieldClass}
            />
          </Field>
        </div>
      </fieldset>

      {/* Partie 2 : type de demande */}
      <fieldset>
        <legend className="mb-4 font-[family-name:var(--font-manrope)] text-lg font-semibold">
          <span className="mr-2 text-nostek-blue">02</span>Votre demande
        </legend>

        <div className="grid gap-3 sm:grid-cols-3">
          {requestTypes.map((option) => (
            <label
              key={option.value}
              className="cursor-pointer rounded-lg border border-border px-4 py-3 text-center text-sm font-medium transition-colors hover:border-nostek-blue/60 has-[:checked]:border-nostek-blue has-[:checked]:bg-nostek-blue/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-nostek-blue/40"
            >
              <input
                type="radio"
                name="type"
                value={option.value}
                checked={values.type === option.value}
                onChange={() => update("type", option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Partie 3 : le projet */}
      <fieldset className="space-y-4">
        <legend className="mb-4 font-[family-name:var(--font-manrope)] text-lg font-semibold">
          <span className="mr-2 text-nostek-blue">03</span>Votre projet
        </legend>

        {/* Champs affichés seulement pour un devis */}
        <AnimatePresence initial={false}>
          {values.type === "devis" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="grid gap-4 pb-4 sm:grid-cols-2">
                <Field id="budget" label="Budget estimé" error={errors.budget}>
                  <select
                    id="budget"
                    value={values.budget}
                    onChange={(e) => update("budget", e.target.value)}
                    aria-invalid={!!errors.budget}
                    aria-describedby={errors.budget ? "budget-error" : undefined}
                    className={fieldClass}
                  >
                    <option value="">Choisir…</option>
                    <option value="moins-1000">Moins de 1 000 €</option>
                    <option value="1000-3000">1 000 € à 3 000 €</option>
                    <option value="3000-6000">3 000 € à 6 000 €</option>
                    <option value="plus-6000">Plus de 6 000 €</option>
                    <option value="inconnu">Je ne sais pas encore</option>
                  </select>
                </Field>

                <Field id="deadline" label="Délai souhaité" optional>
                  <select
                    id="deadline"
                    value={values.deadline}
                    onChange={(e) => update("deadline", e.target.value)}
                    className={fieldClass}
                  >
                    <option value="">Choisir…</option>
                    <option value="urgent">Dès que possible</option>
                    <option value="1-3-mois">1 à 3 mois</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </Field>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Field id="message" label="Décrivez votre projet" error={errors.message}>
          <textarea
            id="message"
            rows={5}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            placeholder="Votre activité, ce que vous attendez du site, vos idées…"
            className={fieldClass}
          />
        </Field>
      </fieldset>

      {/* Champ piège : invisible, ne pas remplir */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Ne pas remplir</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-destructive">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSending}
        className="w-full rounded-lg bg-gradient-to-r from-nostek-blue to-nostek-blue-light px-6 py-3.5 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nostek-blue"
      >
        {isSending ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>

      <p className="text-xs leading-5 text-muted-foreground">
        Les informations saisies servent uniquement à répondre à votre demande.
        Voir notre{" "}
        <Link
          href="/politique-de-confidentialite"
          className="underline underline-offset-4 hover:text-foreground"
        >
          politique de confidentialité
        </Link>
        .
      </p>
    </form>
  );
}