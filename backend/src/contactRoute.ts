import { Router } from "express";
import { contactSchema } from "./contactSchema.js";
import { sendContactEmail } from "./sendContactEmail.js";

export const contactRouter = Router();

contactRouter.post("/", async (req, res) => {
  // Champ piège : invisible pour un humain, rempli par les robots.
  if (req.body?.website) {
    res.status(200).json({ ok: true });
    return;
  }

  const result = contactSchema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path[0],
      message: issue.message,
    }));
    res.status(400).json({ error: "Données invalides.", errors });
    return;
  }

  try {
    await sendContactEmail(result.data);
    res.status(200).json({ ok: true });
  } catch (error) {
    // Seul le message technique est écrit dans les logs, pas les données du visiteur
    console.error("Échec de l'envoi :", error);
    res.status(502).json({
      error: "L'envoi a échoué. Réessayez dans un instant.",
    });
  }
});

