import type { ZodType } from "zod";

type ParseResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

// Turns the AI's text into checked data, or explains why it failed.
export function parseAIJson<T>(text: string, schema: ZodType<T>): ParseResult<T> {
  // Some models wrap JSON in ```json fences even when told not to.
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    return { ok: false, error: "The AI response was not valid JSON." };
  }

  const result = schema.safeParse(parsed);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "response"}: ${issue.message}`)
      .join("; ");
    return { ok: false, error: `The AI response had the wrong shape. ${details}` };
  }

  return { ok: true, data: result.data };
}