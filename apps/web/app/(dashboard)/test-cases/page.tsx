import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import TestCaseManager from "@/components/test-cases/TestCaseManager";
import type { TestCaseRow } from "@/components/test-cases/types";
import { createClient } from "@/lib/supabase/server";

export default async function TestCasesPage() {
  const supabase = await createClient();

  // Row Level Security returns only the logged-in user's rows.
  const [{ data: projects }, { data: testCases }] = await Promise.all([
    supabase
      .from("projects")
      .select("id, name")
      .order("created_at", { ascending: false }),
    supabase
      .from("test_cases")
      .select(
        "id, project_id, case_code, scenario, test_type, priority, steps, input_data, expected_result, status"
      )
      .order("case_code", { ascending: true }),
  ]);

  return (
    <>
      <PageHeader
        title="Test Cases"
        description="Generate, edit, save and export test cases."
      />

      {!projects || projects.length === 0 ? (
        <Card title="Create a project first">
          <EmptyState
            title="No projects yet"
            description="Test cases are saved inside a project. Create one on the Projects page, then come back here."
          />
          <div className="mt-4 text-center">
            <Link
              href="/projects"
              className="inline-flex rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
            >
              Go to Projects
            </Link>
          </div>
        </Card>
      ) : (
        <TestCaseManager
          projects={projects}
          testCases={(testCases ?? []) as TestCaseRow[]}
        />
      )}
    </>
  );
}