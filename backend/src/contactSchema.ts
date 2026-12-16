import { z } from "zod";

export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Indiquez votre nom.").max(100),
    email: z
      .string()
      .trim()
      .email("Indiquez une adresse e-mail valide.")
      .max(200),
    phone: z.string().trim().max(30).default(""),
    company: z.string().trim().max(100).default(""),
    type: z.enum(["projet", "devis", "question"]),
    budget: z.string().trim().max(50).default(""),
    deadline: z.string().trim().max(50).default(""),
    message: z
      .string()
      .trim()
      .min(20, "Décrivez votre demande en quelques phrases.")
      .max(5000, "Message trop long."),
  })
  .refine((data) => data.type !== "devis" || data.budget !== "", {
    message: "Choisissez une fourchette de budget.",
    path: ["budget"],
  });

export type ContactData = z.infer<typeof contactSchema>;