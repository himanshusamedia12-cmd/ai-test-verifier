export type TestCaseRow = {
  id: string;
  project_id: string;
  case_code: string;
  scenario: string;
  test_type: "positive" | "negative" | "boundary" | "error";
  priority: "high" | "medium" | "low";
  steps: string | null;
  input_data: string | null;
  expected_result: string;
  status: "not_run" | "passed" | "failed" | "could_not_run";
};

export type ProjectOption = {
  id: string;
  name: string;
};