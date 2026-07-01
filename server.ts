import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client to prevent crashes if key is initially missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API endpoint to generate custom Indian-market growth strategy using Gemini
app.post("/api/grow/strategy", async (req: express.Request, res: express.Response) => {
  try {
    const { vertical, audience, constraint } = req.body;

    if (!vertical || !audience || !constraint) {
      return res.status(400).json({ error: "Missing parameters: vertical, audience, and constraint are required." });
    }

    const ai = getGeminiClient();

    const prompt = `
      You are a legendary growth marketing strategist, expert product manager (PM), and MBA hackathon mentor specializing in scaling digital and AI platforms in the Indian market (specifically "Bharat" - Tier 2, Tier 3 cities, and rural areas, as well as tech-savvy Tier 1).
      
      The user wants to grow a new AI platform in India with this profile:
      - AI Product Vertical: ${vertical}
      - Target Audience Segment: ${audience}
      - Primary Growth Constraint: ${constraint}

      Provide a comprehensive, high-fidelity, highly actionable growth playbook. Focus on the hard realities of India: low digital trust, language barriers (vernacular-first), UPI micro-transactions, mobile-first storage limitations, and family/community trust circles.

      Return a strict JSON response. Do NOT use markdown code blocks or any wrapper other than the JSON itself. Values should be written in a highly professional, strategic, and punchy manner.

      JSON Schema:
      {
        "platformName": "Catchy, humble, vernacular suggested name for this AI product (e.g. incorporating terms like 'Sathi', 'Mitra', 'Dost', 'Guruji', 'Seva', 'Kendra', etc. that resonates in India)",
        "marketInsight": "A deep regional or psychographic insight into how this specific audience segment thinks about tech/AI and where their natural friction lies.",
        "onboardingRedesign": {
          "actionableUXTactic": "UX Redesign: How to redesign the first 30 seconds of onboarding. E.g. zero-friction, WhatsApp OTP instead of passwords, voice search, or simple interactive tutorial.",
          "magicMomentDescription": "The exact 'Aha!' moment the user must experience in under 30 seconds to recognize the immediate ROI of the tool.",
          "frictionReduction": "Credentials Tactic: How to completely eliminate onboarding drop-offs (e.g. single-tap Google/Truecaller login or guest-mode access)."
        },
        "trustBuildingMechanism": {
          "tactic": "A specific mechanism to earn trust (e.g. local community champions, digital safety badge, mimicking a traditional local helper, or transparent data privacy).",
          "upiSachetStrategy": "Sachet-Sized Pricing: Localized UPI sachet monetization (e.g., ₹5 or ₹10 micro-purchases or pay-per-query model designed for budget-conscious Indian users)."
        },
        "retentionAndHabitLoop": {
          "habitTrigger": "A daily or weekly hook/habit trigger (e.g., low-bandwidth morning updates, regional calendars, or offline SMS alerts).",
          "gamificationVernacular": "Vernacular Retention: Non-complex engagement hook (e.g., WhatsApp-shareable status cards, regional community leaderboard, or token rewards)."
        },
        "viralSpreadLoop": {
          "referralHook": "Viral Referral Loop: A self-propagating loop (e.g. 'Invite a neighbor to get 5 free voice queries', community share incentive, or retail merchant networks).",
          "socialProofTemplate": "Hinglish/Vernacular WhatsApp Forward: A ready-made, highly shareable message template that users would forward to their family/colleague WhatsApp groups."
        },
        "keyGrowthKPIs": [
          "KPI 1 (e.g., WhatsApp Share-to-Signup Ratio)",
          "KPI 2 (e.g., UPI Sachet Re-purchase Rate)",
          "KPI 3 (e.g., Vernacular Voice/Text Query Ratio)"
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            platformName: { type: Type.STRING },
            marketInsight: { type: Type.STRING },
            onboardingRedesign: {
              type: Type.OBJECT,
              properties: {
                actionableUXTactic: { type: Type.STRING },
                magicMomentDescription: { type: Type.STRING },
                frictionReduction: { type: Type.STRING },
              },
              required: ["actionableUXTactic", "magicMomentDescription", "frictionReduction"],
            },
            trustBuildingMechanism: {
              type: Type.OBJECT,
              properties: {
                tactic: { type: Type.STRING },
                upiSachetStrategy: { type: Type.STRING },
              },
              required: ["tactic", "upiSachetStrategy"],
            },
            retentionAndHabitLoop: {
              type: Type.OBJECT,
              properties: {
                habitTrigger: { type: Type.STRING },
                gamificationVernacular: { type: Type.STRING },
              },
              required: ["habitTrigger", "gamificationVernacular"],
            },
            viralSpreadLoop: {
              type: Type.OBJECT,
              properties: {
                referralHook: { type: Type.STRING },
                socialProofTemplate: { type: Type.STRING },
              },
              required: ["referralHook", "socialProofTemplate"],
            },
            keyGrowthKPIs: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: [
            "platformName",
            "marketInsight",
            "onboardingRedesign",
            "trustBuildingMechanism",
            "retentionAndHabitLoop",
            "viralSpreadLoop",
            "keyGrowthKPIs"
          ],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No text returned from Gemini model.");
    }

    const data = JSON.parse(text.trim());
    res.json(data);
  } catch (error: any) {
    console.error("Gemini Playbook Generation Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate your personalized growth strategy playbook." });
  }
});

// Serve static assets in production, otherwise mount Vite dev server as middleware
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
    app.get("*", (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BharatAI backend server active at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
