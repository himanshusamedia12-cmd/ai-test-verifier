import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { callAI } from "@/lib/ai/callAI";
import { AIError } from "@/lib/ai/errors";
import {
  buildTestCasePrompt,
  TEST_CASE_SYSTEM_INSTRUCTION,
} from "@/lib/ai/prompts/testCaseGeneration";
import { generatedTestCasesSchema } from "@/lib/ai/schemas/testCases";
import { requirementSummarySchema } from "@/lib/ai/schemas/requirementSummary";
import { parseAIJson } from "@/lib/ai/parseAIJson";

const inputSchema = z.object({
  requirementId: z.string().uuid("requirementId must be a valid id."),
  scenarioType: z
    .enum(["all", "positive", "negative", "boundary", "error"])
    .default("all"),
});

function errorResponse(status: number, error: string, message: string) {
  return NextResponse.json({ error, message }, { status });
}

export async function POST(request: Request) {
  // 1. Who is calling?
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;
  if (!userId) {
    return errorResponse(401, "unauthorized", "Please log in first.");
  }

  // 2. Check the input.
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
  const { requirementId, scenarioType } = input.data;

  // 3. Load the requirement (RLS returns it only if it is yours).
  const { data: requirement } = await supabase
    .from("requirements")
    .select("id, project_id, source_text, summary")
    .eq("id", requirementId)
    .maybeSingle();

  if (!requirement) {
    return errorResponse(404, "requirement_not_found", "Requirement not found.");
  }

  const summary = requirementSummarySchema.safeParse(requirement.summary);
  if (!summary.success) {
    return errorResponse(
      400,
      "requirement_not_analyzed",
      "Analyze this requirement first, then generate test cases."
    );
  }

  // 4. Ask the AI and validate the answer.
  let aiText: string;
  try {
    const ai = await callAI(
      "test_case_generation",
      buildTestCasePrompt(requirement.source_text, summary.data, scenarioType),
      { systemInstruction: TEST_CASE_SYSTEM_INSTRUCTION }
    );
    aiText = ai.text;
  } catch (error) {
    if (error instanceof AIError) {
      return errorResponse(502, error.code, error.message);
    }
    throw error;
  }

  const parsed = parseAIJson(aiText, generatedTestCasesSchema);
  if (!parsed.ok) {
    return errorResponse(502, "invalid_ai_response", parsed.error);
  }

  // 5. Continue the TC-001, TC-002, ... numbering inside this project.
  const { data: existing } = await supabase
    .from("test_cases")
    .select("case_code")
    .eq("project_id", requirement.project_id);

  let highest = 0;
  for (const row of existing ?? []) {
    const match = /^TC-(\d+)$/.exec(row.case_code);
    if (match) highest = Math.max(highest, Number(match[1]));
  }

  const rows = parsed.data.test_cases.map((testCase, index) => ({
    project_id: requirement.project_id,
    requirement_id: requirement.id,
    user_id: userId,
    case_code: `TC-${String(highest + index + 1).padStart(3, "0")}`,
    scenario: testCase.scenario,
    test_type: testCase.test_type,
    priority: testCase.priority,
    steps: testCase.steps,
    input_data: testCase.input_data,
    expected_result: testCase.expected_result,
  }));

  // 6. Save all rows together.
  const { data: saved, error: saveError } = await supabase
    .from("test_cases")
    .insert(rows)
    .select(
      "id, case_code, scenario, test_type, priority, steps, input_data, expected_result, status"
    );

  if (saveError || !saved) {
    if (saveError?.code === "23505") {
      return errorResponse(
        409,
        "duplicate_case_code",
        "Test case numbers collided. Please try again."
      );
    }
    return errorResponse(
      500,
      "save_failed",
      "The test cases were generated but could not be saved. Please try again."
    );
  }

  return NextResponse.json({ label: "AI suggestion", testCases: saved });
}