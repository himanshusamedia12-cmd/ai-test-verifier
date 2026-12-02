// The AI features our app supports. More are added in later phases.
export type AIFeature = "requirement_analysis" | "test_case_generation";

type FeatureConfig = {
  provider: "gemini";
  model: string;
  temperature: number;
  expectsJson: boolean;
};

// One place to change models and settings.
export const FEATURE_CONFIG: Record<AIFeature, FeatureConfig> = {
  requirement_analysis: {
    provider: "gemini",
   model: "gemini-3.5-flash-lite",
    temperature: 0.2,
    expectsJson: true,
  },
  test_case_generation: {
    provider: "gemini",
    model: "gemini-3.1-flash-lite",
    temperature: 0.3,
    expectsJson: true,
  },
};