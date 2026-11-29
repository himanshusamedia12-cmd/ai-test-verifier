import { z } from "zod";

// Every field is a list of short text items.
export const requirementSummarySchema = z.object({
  features: z.array(z.string()),
  business_rules: z.array(z.string()),
  missing_requirements: z.array(z.string()),
  ambiguities: z.array(z.string()),
  edge_cases: z.array(z.string()),
});

// TypeScript type created automatically from the schema.
export type RequirementSummary = z.infer<typeof requirementSummarySchema>;