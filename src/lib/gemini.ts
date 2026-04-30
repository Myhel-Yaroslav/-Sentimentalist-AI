import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface AnalysisResult {
  emotion: "позитивна" | "нейтральна" | "негативна";
  tone: string;
  intensity: number;
  reason: string;
  risks: string[];
  recommendations: string[];
  improved_text: string;
}

export async function analyzeText(text: string): Promise<AnalysisResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: text,
    config: {
      systemInstruction: "Analyze the user's text and return a JSON with: emotion (позитивна, нейтральна, негативна), tone (дружній, агресивний, формальний, неформальний, впевнений, невпевнений), intensity (0-10), reason (1-2 sentences in Ukrainian), risks (list of strings in Ukrainian), recommendations (list of strings in Ukrainian), and improved_text (rewritten polished version in Ukrainian). Ensure all output text except keys is in Ukrainian.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          emotion: {
            type: Type.STRING,
            description: "позитивна, нейтральна, негативна",
          },
          tone: {
            type: Type.STRING,
            description: "дружній, агресивний, формальний, неформальний, впевнений, невпевнений тощо",
          },
          intensity: {
            type: Type.INTEGER,
            description: "0 to 10",
          },
          reason: {
            type: Type.STRING,
            description: "1-2 sentences explaining the emotion and tone",
          },
          risks: {
            type: Type.ARRAY,
            items: {
              type: Type.STRING
            },
            description: "List of potential communication risks (Aggression, Unprofessionalism, etc.)",
          },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.STRING
            },
            description: "List of Tips for Improvement",
          },
          improved_text: {
            type: Type.STRING,
            description: "A polished and rewritten version of the text",
          }
        },
        required: ["emotion", "tone", "intensity", "reason", "risks", "recommendations", "improved_text"]
      }
    }
  });

  const rawJson = response.text || "{}";
  try {
    return JSON.parse(rawJson) as AnalysisResult;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Не вдалося обробити відповідь від AI.");
  }
}
