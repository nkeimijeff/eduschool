import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// Initialize Gemini Client
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Dropout Risk Analysis Endpoint
app.post("/api/ai/predict-dropout", async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      return res.status(400).json({
        error: "Clé API Gemini non configurée dans Secrets.",
        suggestion: "Veuillez ajouter GEMINI_API_KEY dans les paramètres.",
      });
    }

    const { student } = req.body;
    const prompt = `Analyse le lycéen suivant et évalue son risque de décrochage scolaire ou d'échec au Baccalauréat (sur une échelle de 0% à 100%).
Données de l'élève (Lycée):
- Nom: ${student.firstName} ${student.lastName}
- Classe: ${student.className}
- Moyenne générale: ${student.gpa}/20
- Nombre d'absences non justifiées: ${student.unjustifiedAbsences}
- Comportement/Remarques de la Vie Scolaire: ${student.behaviorNotes || "Aucune note spécifique"}
- Retards de paiement (Cantine/Internat/Scolarité): ${student.paymentStatus === 'Late' ? 'Oui' : 'Non'}

Réponds obligatoirement au format JSON strict avec la structure suivante:
{
  "riskLevel": "Faible" | "Moyen" | "Élevé" | "Critique",
  "riskPercentage": number,
  "keyFactors": string[],
  "recommendedActions": string[],
  "summaryComment": string
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    return res.json(data);
  } catch (error: any) {
    console.error("Error in predict-dropout:", error);
    return res.status(500).json({ error: error.message || "Erreur de prédiction IA" });
  }
});

// AI Grade Commentary Endpoint
app.post("/api/ai/generate-bulletin-comment", async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      return res.status(400).json({
        error: "Clé API Gemini non configurée.",
      });
    }

    const { studentName, classRank, gpa, subjects, attendance } = req.body;
    const prompt = `Génère une appréciation générale pédagogique pour le bulletin trimestriel de l'élève de lycée ${studentName}.
Moyenne générale: ${gpa}/20 (Rang dans la classe: ${classRank})
Assiduité / Taux de présence Vie Scolaire: ${attendance}%
Notes par matière (Spécialités / Tronc Commun / BAC): ${JSON.stringify(subjects)}

Rédige un avis synthétique pour le Conseil de Classe (3-4 phrases) valorisant les points forts et donnant un conseil d'amélioration pour le Baccalauréat et Parcoursup.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    return res.json({ comment: response.text });
  } catch (error: any) {
    console.error("Error generating comment:", error);
    return res.status(500).json({ error: error.message || "Erreur de génération" });
  }
});

// AI Educational Assistant Chatbot Endpoint
app.post("/api/ai/chat", async (req, res) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      return res.status(400).json({
        reply: "Bonjour ! L'assistant IA EduGestion nécessite la clé GEMINI_API_KEY dans les secrets du serveur.",
      });
    }

    const { message, context, role } = req.body;
    const systemInstruction = `Tu es LycéeBot, l'assistant virtuel IA intelligent de l'établissement d'enseignement secondaire (Lycée).
Tu aides les élèves, parents, enseignants et personnels (Rôle actuel: ${role || "Utilisateur"}) sur les questions concernant les cours, le règlement intérieur, la demi-pension, l'internat, le CDI, les examens du Bac, Parcoursup, la Vie Scolaire (CPE) et les emplois du temps.
Réponds de façon professionnelle, bienveillante, claire et en français.
Contexte actuel du lycée: ${JSON.stringify(context || {})}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: message,
      config: {
        systemInstruction,
      },
    });

    return res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Error in chat:", error);
    return res.status(500).json({ reply: "Désolé, une erreur est survenue dans le traitement de votre demande." });
  }
});

// Start Express + Vite Server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EduGestion ERP Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
