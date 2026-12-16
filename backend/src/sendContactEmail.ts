import { Resend } from "resend";
import type { ContactData } from "./contactSchema.js";

const typeLabels: Record<ContactData["type"], string> = {
  projet: "Parler d'un projet",
  devis: "Demande de devis",
  question: "Question",
};

// Retire les retours à la ligne : on ne laisse jamais un visiteur
// modifier la structure d'un en-tête d'e-mail via son nom.
function oneLine(text: string): string {
  return text.replace(/[\r\n]+/g, " ");
}

export async function sendContactEmail(data: ContactData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    throw new Error("Variables d'environnement Resend manquantes dans .env");
  }

  const lines = [
    `Type : ${typeLabels[data.type]}`,
    `Nom : ${oneLine(data.name)}`,
    `E-mail : ${data.email}`,
    `Téléphone : ${data.phone || "—"}`,
    `Entreprise : ${data.company || "—"}`,
  ];

  if (data.type === "devis") {
    lines.push(`Budget : ${data.budget || "—"}`);
    lines.push(`Délai : ${data.deadline || "—"}`);
  }

  lines.push("", data.message);

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `[NOSTEK] ${typeLabels[data.type]} de ${oneLine(data.name)}`,
    text: lines.join("\n"),
  });

  if (error) {
    throw new Error(`Resend : ${error.message}`);
  }
}