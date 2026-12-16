import "dotenv/config";
import express, { type ErrorRequestHandler } from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { contactRouter } from "./contactRoute.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

// 1. En-têtes de sécurité standards
app.use(helmet());

// 2. Seul mon site est autorisé à appeler ce serveur depuis un navigateur
app.use(cors({ origin: FRONTEND_URL, methods: ["GET", "POST"] }));

// 3. Lecture du JSON (taille limitée)
app.use(express.json({ limit: "10kb" }));

// 4. Limite : 5 demandes par heure et par adresse IP
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Trop de demandes. Réessayez plus tard." },
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/contact", contactLimiter, contactRouter);

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  // Express requires four parameters to recognize error middleware.
  void _next;
  console.error(err);
  const status = typeof err.status === "number" ? err.status : 500;
  res.status(status).json({
    error: status >= 500 ? "Erreur serveur." : "Requête invalide.",
  });
};
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Backend démarré sur http://localhost:${PORT}`);
  console.log(`Site autorisé (CORS) : ${FRONTEND_URL}`);
});