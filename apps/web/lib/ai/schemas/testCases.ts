import { z } from "zod";

export const TEST_TYPES = ["positive", "negative", "boundary", "error"] as const;

export const generatedTestCaseSchema = z.object({
  scenario: z.string().trim().min(1),
  test_type: z.enum(TEST_TYPES),
  priority: z.enum(["high", "medium", "low"]),
  steps: z.string(),
  input_data: z.string(),
  expected_result: z.string().trim().min(1),
});

export const generatedTestCasesSchema = z.object({
  test_cases: z.array(generatedTestCaseSchema).min(1).max(30),
});

export type GeneratedTestCase = z.infer<typeof generatedTestCaseSchema>;