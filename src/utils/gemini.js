import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const generateText = async (prompt) => {
  return await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 500,
      responseMimeType: "application/json",
      responseSchema: {
        type: "object",
        properties: {
          name: { type: "string" },
          role: { type: "string" },
          skills: {
            type: "array",
            items: { type: "string" },
          },
        },
        required: ["name", "role"],
      },
    },
  });
};
