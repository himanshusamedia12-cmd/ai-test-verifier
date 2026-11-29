import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { callAI } from "@/lib/ai/callAI";
import { AIError } from "@/lib/ai/errors";
import {
  buildRequirementPrompt,
  REQUIREMENT_SYSTEM_INSTRUCTION,
} from "@/lib/ai/prompts/requirementAnalysis";
import { requirementSummarySchema } from "@/lib/ai/schemas/requirementSummary";
import { parseAIJson } from "@/lib/ai/parseAIJson";

// What the browser is allowed to send us.
const inputSchema = z.object({
  projectId: z.string().uuid("projectId must be a valid project id."),
  title: z.string().trim().max(120).optional(),
  text: z
    .string()
    .trim()
    .min(10, "Please enter at least 10 characters of requirements.")
    .max(15000, "Requirements are too long (maximum 15,000 characters)."),
});

function errorResponse(status: number, error: string, message: string) {
  return NextResponse.json({ error, message }, { status });
}

export async function POST(request: Request) {
  // 1. Who is calling? Verified on the server.
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    return errorResponse(401, "unauthorized", "Please log in first.");
  }

  // 2. Read and check the input.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "invalid_input", "Request body must be JSON.");
  }

  const input = inputSchema.safeParse(body);
  if (!input.success) {
    return errorResponse(
      400,
      "invalid_input",
      input.error.issues[0]?.message ?? "Invalid input."
    );
  }
  const { projectId, text } = input.data;
  const title = input.data.title || text.slice(0, 60);

  // 3. Does this project exist and belong to the user? (RLS hides other users' projects.)
  const { data: project } = await supabase
    .from("projects")
    .select("id")
    .eq("id", projectId)
    .maybeSingle();

  if (!project) {
    return errorResponse(404, "project_not_found", "Project not found.");
  }

  // 4. Ask the AI, then validate its answer.
  let aiText: string;
  let provider: string;
  let model: string;
  try {
    const ai = await callAI(
      "requirement_analysis",
      buildRequirementPrompt(text),
      { systemInstruction: REQUIREMENT_SYSTEM_INSTRUCTION }
    );
    aiText = ai.text;
    provider = ai.provider;
    model = ai.model;
  } catch (error) {
    if (error instanceof AIError) {
      return errorResponse(502, error.code, error.message);
    }
    throw error;
  }

  const parsed = parseAIJson(aiText, requirementSummarySchema);
  if (!parsed.ok) {
    // Nothing is saved when the AI answer is invalid.
    return errorResponse(502, "invalid_ai_response", parsed.error);
  }

  // 5. Save. user_id comes from verified claims, never from the request.
  const { data: saved, error: saveError } = await supabase
    .from("requirements")
    .insert({
      project_id: projectId,
      user_id: userId,
      title,
      source_text: text,
      summary: parsed.data,
      status: "analyzed",
    })
    .select("id, title, summary, status, created_at")
    .single();

  if (saveError || !saved) {
    return errorResponse(
      500,
      "save_failed",
      "The analysis worked but could not be saved. Please try again."
    );
  }

  // 6. Return it, labelled as an AI suggestion (never a confirmed result).
  return NextResponse.json({
    label: "AI suggestion",
    provider,
    model,
    requirement: saved,
  });
}
