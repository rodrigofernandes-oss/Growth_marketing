import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CampaignObjective } from "../types";

// Initialize directly with process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const suggestionSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    source: { type: Type.STRING, description: "Suggested utm_source (e.g., instagram, newsletter)" },
    medium: { type: Type.STRING, description: "Suggested utm_medium (e.g., social, email)" },
    objective: { 
      type: Type.STRING, 
      description: "One of the standard objectives",
      enum: Object.values(CampaignObjective)
    },
    detail: { type: Type.STRING, description: "Short descriptive name for the campaign detail" },
    content: { type: Type.STRING, description: "Suggestion for content or creative differentiation" }
  },
  required: ["source", "medium", "objective", "detail"]
};

export const getUtmSuggestions = async (description: string) => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not configured");
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a digital marketing expert. Based on the following campaign description, suggest the best UTM parameters adhering to best practices (lowercase, snake_case).
      
      Description: "${description}"
      
      Rules:
      1. Source should be the platform (google, newsletter, meta).
      2. Medium should be the channel (cpc, email, social).
      3. Objective must be one of: awareness, conversao, retencao, winback, trafego, leads.
      4. Keep detail short and descriptive.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: suggestionSchema
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};