import StatusBadge from "@/components/ui/StatusBadge";
import type { TestCaseRow } from "./types";

const TYPE_TONE = {
  positive: "success",
  negative: "danger",
  boundary: "warning",
  error: "neutral",
} as const;

const PRIORITY_TONE = {
  high: "danger",
  medium: "warning",
  low: "neutral",
} as const;

const STATUS_DISPLAY = {
  not_run: { label: "Not run", tone: "neutral" },
  passed: { label: "Passed", tone: "success" },
  failed: { label: "Failed", tone: "danger" },
  could_not_run: { label: "Could not run", tone: "warning" },
} as const;

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

const headerCell =
  "whitespace-nowrap px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-500";
const bodyCell = "px-3 py-3 align-top text-sm text-gray-700";

type TestCaseTableProps = {
  testCases: TestCaseRow[];
};

export default function TestCaseTable({ testCases }: TestCaseTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className={headerCell}>ID</th>
            <th className={headerCell}>Scenario</th>
            <th className={headerCell}>Type</th>
            <th className={headerCell}>Priority</th>
            <th className={headerCell}>Input data</th>
            <th className={headerCell}>Expected result</th>
            <th className={headerCell}>Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {testCases.map((testCase) => {
            const status = STATUS_DISPLAY[testCase.status];
            return (
              <tr key={testCase.id}>
                <td className={`${bodyCell} whitespace-nowrap font-medium text-gray-900`}>
                  {testCase.case_code}
                </td>
                <td className={`${bodyCell} min-w-48`}>{testCase.scenario}</td>
                <td className={bodyCell}>
                  <StatusBadge
                    label={capitalize(testCase.test_type)}
                    tone={TYPE_TONE[testCase.test_type]}
                  />
                </td>
                <td className={bodyCell}>
                  <StatusBadge
                    label={capitalize(testCase.priority)}
                    tone={PRIORITY_TONE[testCase.priority]}
                  />
                </td>
                <td className={`${bodyCell} min-w-48`}>
                  {testCase.input_data || "—"}
                </td>
                <td className={`${bodyCell} min-w-56`}>
                  {testCase.expected_result}
                </td>
                <td className={`${bodyCell} whitespace-nowrap`}>
                  <StatusBadge label={status.label} tone={status.tone} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}