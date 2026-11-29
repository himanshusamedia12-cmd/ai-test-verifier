import "server-only";
import { GoogleGenAI } from "@google/genai";
import { AIError } from "./errors";
import { FEATURE_CONFIG, type AIFeature } from "./config";

type CallAIOptions = {
  systemInstruction?: string;
};

export type CallAIResult = {
  text: string;
  provider: "gemini";
  model: string;
};

const MAX_ATTEMPTS = 3;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function callAI(
  feature: AIFeature,
  prompt: string,
  options: CallAIOptions = {}
): Promise<CallAIResult> {
  const settings = FEATURE_CONFIG[feature];

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new AIError("missing_key", "GEMINI_API_KEY is not set on the server.");
  }

  const ai = new GoogleGenAI({ apiKey });

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: settings.model,
        contents: prompt,
        config: {
          temperature: settings.temperature,
          systemInstruction: options.systemInstruction,
          ...(settings.expectsJson && { responseMimeType: "application/json" }),
        },
      });

      const text = response.text;
      if (!text) {
        throw new AIError("empty_response", "The AI returned an empty response.");
      }

      return { text, provider: "gemini", model: settings.model };
    } catch (error) {
      if (error instanceof AIError) throw error;

      const status = (error as { status?: number }).status;

       console.error(
        `[callAI] ${feature} failed with status ${status}:`,
        error instanceof Error ? error.message : error
      );
         

      // 503 = provider is busy. Wait a little and try again.
      if (status === 503 && attempt < MAX_ATTEMPTS) {
        await sleep(1000 * attempt);
        continue;
      }

      if (status === 503) {
        throw new AIError(
          "provider_unavailable",
          "The AI provider is busy right now. Please try again in a minute."
        );
      }

      if (status === 429) {
        throw new AIError(
          "rate_limited",
          "The AI provider's rate limit was reached. Please try again later."
        );
      }

      const message = error instanceof Error ? error.message : "Unknown error";
      throw new AIError("provider_error", `The AI provider failed: ${message}`);
    }
  }

  // The loop always returns or throws, but TypeScript needs this line.
  throw new AIError("provider_unavailable", "The AI provider did not respond.");
}