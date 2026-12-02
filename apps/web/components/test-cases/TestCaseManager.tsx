"use client";

import { useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import TestCaseTable from "@/components/test-cases/TestCaseTable";
import type { ProjectOption, TestCaseRow } from "@/components/test-cases/types";

const TYPE_FILTERS = [
  { value: "all", label: "All types" },
  { value: "positive", label: "Positive" },
  { value: "negative", label: "Negative" },
  { value: "boundary", label: "Boundary" },
  { value: "error", label: "Error" },
] as const;

type TypeFilter = (typeof TYPE_FILTERS)[number]["value"];

const selectStyles =
  "rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200";

type TestCaseManagerProps = {
  projects: ProjectOption[];
  testCases: TestCaseRow[];
};

export default function TestCaseManager({
  projects,
  testCases,
}: TestCaseManagerProps) {
  const [projectId, setProjectId] = useState(projects[0]?.id ?? "");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");

  const projectCases = useMemo(
    () => testCases.filter((testCase) => testCase.project_id === projectId),
    [testCases, projectId]
  );

  const visibleCases = useMemo(
    () =>
      typeFilter === "all"
        ? projectCases
        : projectCases.filter((testCase) => testCase.test_type === typeFilter),
    [projectCases, typeFilter]
  );

  return (
    <Card
      title="Test case list"
      description="Test cases are AI suggestions until you run them."
      action={
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" disabled>
            Export CSV
          </Button>
          <Button variant="secondary" disabled>
            Export Markdown
          </Button>
          <Button disabled>Generate test cases</Button>
        </div>
      }
    >
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <select
          aria-label="Project"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className={selectStyles}
        >
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Scenario type"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
          className={selectStyles}
        >
          {TYPE_FILTERS.map((filter) => (
            <option key={filter.value} value={filter.value}>
              {filter.label}
            </option>
          ))}
        </select>

        <span className="text-sm text-gray-500">
          Showing {visibleCases.length} of {projectCases.length}
        </span>
      </div>

      {projectCases.length === 0 ? (
        <EmptyState
          title="No test cases yet"
          description="Analyze your requirements first, then generate positive, negative, boundary and error test cases here."
        />
      ) : visibleCases.length === 0 ? (
        <EmptyState
          title="No test cases match this filter"
          description="Choose a different scenario type to see more."
        />
      ) : (
        <TestCaseTable testCases={visibleCases} />
      )}
    </Card>
  );
}