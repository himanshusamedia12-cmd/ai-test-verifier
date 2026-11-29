import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY is missing. Check apps/web/.env.local");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

try {
  const response = await ai.models.generateContent({
    model: "gemini-3.8-flash",
    contents: "In one short sentence, what is a software test case?",
  });

  console.log("Gemini says:", response.text);
} catch (error) {
  console.error("Gemini call failed:", error.message);
}