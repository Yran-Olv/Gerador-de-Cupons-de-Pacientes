import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;
  app.use(express.json());

  let cachedToken: string | null = null;
  let tokenExpiry: number = 0;

  async function getClinicandoToken() {
    const apiKey = process.env.CLINICANDO_API_KEY;
    if (!apiKey) throw new Error("CLINICANDO_API_KEY_MISSING");
    if (cachedToken && Date.now() < tokenExpiry) return cachedToken;

    const response = await fetch("https://api.clinicando.med.br/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": apiKey.trim() },
      body: JSON.stringify({}),
    });

    if (!response.ok) throw new Error(`AUTH_FAILED_${response.status}`);
    const data = await response.json();
    cachedToken = data.token;
    tokenExpiry = Date.now() + 50 * 60 * 1000;
    return cachedToken;
  }

  app.get("/api/patients/:cpf", async (req, res) => {
    try {
      const { cpf } = req.params;
      const token = await getClinicandoToken();
      const response = await fetch(`https://api.clinicando.med.br/patients?cpf=${encodeURIComponent(cpf)}`, {
        headers: { "Content-Type": "application/json", "Authorization": token! },
      });

      if (!response.ok) return res.status(response.status).json({ error: `API_ERROR_${response.status}` });
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: "spa" });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => res.sendFile(path.join(distPath, "index.html")));
  }

  app.listen(PORT, "0.0.0.0", () => console.log(`Server running on port ${PORT}`));
}

startServer().catch(console.error);
