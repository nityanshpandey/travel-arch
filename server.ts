import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI, Type, Schema } from '@google/genai';

dotenv.config();

const app = express();
app.use(cors({
  origin: 'http://localhost:3000', // Allows your Vite frontend port
  methods: ['POST', 'GET', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("CRITICAL ERROR: GEMINI_API_KEY is completely missing from .env file.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

// Enforce a completely rigid Type Structure schema matching the UI layers
const travelSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    destination: { type: Type.STRING },
    totalBudgetUSD: { type: Type.INTEGER },
    durationDays: { type: Type.INTEGER },
    itinerary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER },
          theme: { type: Type.STRING },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                estimatedCostUSD: { type: Type.INTEGER },
                category: { type: Type.STRING }
              },
              required: ["time", "title", "description", "estimatedCostUSD", "category"]
            }
          }
        },
        required: ["day", "theme", "activities"]
      }
    }
  },
  required: ["destination", "totalBudgetUSD", "durationDays", "itinerary"]
};

app.post('/api/generate-itinerary', async (req: Request, res: Response): Promise<void> => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    res.status(400).json({ error: "Invalid layout request prompt provided." });
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: `Create an explicit travel itinerary following this user description: "${prompt}". Organize sequential locations, timings, costs logically. Do not describe external factors outside the json schema context.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: travelSchema,
        temperature: 0.1 // Hard lower bounds restrict divergence and text artifacts
      }
    });

    const rawText = response.text;
    if (!rawText) {
      throw new Error("Empty processing stream received from structural generation block.");
    }

    const structuredJson = JSON.parse(rawText);
    res.json(structuredJson);
  } catch (error) {
    console.error("Backend Parsing Failure Boundary reached:", error);
    res.status(500).json({ error: "Structural processing error occurred on backend." });
  }
});

const PORT = Number(process.env.PORT) || 5001;

// Only spin up the live listening instance if running locally 
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Backend Active] Local testing server active on port ${PORT}`);
  });
}

// Export the app instance natively for Vercel's serverless handler
export default app;