import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import DataTable from "@/components/ui/DataTable";

export default function TestRunsPage() {
  return (
    <>
      <PageHeader
        title="Test Runs"
        description="Run automated tests and review real execution results."
      />
      <div className="space-y-6">
        <Card
          title="Start a test run"
          description="Enter the address of the web application to test."
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="url"
              placeholder="https://your-app.example.com"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
            <Button disabled className="shrink-0">Run tests</Button>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Tests run in a separate worker. This is connected in Phase 5.
          </p>
        </Card>

        <Card title="Run history" description="Only real execution results appear here.">
          <div className="mb-4 flex flex-wrap gap-2">
            <StatusBadge label="Queued" tone="neutral" />
            <StatusBadge label="Running" tone="info" />
            <StatusBadge label="Passed" tone="success" />
            <StatusBadge label="Failed" tone="danger" />
            <StatusBadge label="Could not run" tone="warning" />
          </div>
          <DataTable
            columns={["Run ID", "Target", "Status", "Passed", "Failed", "Could not run", "Started"]}
            emptyTitle="No test runs yet"
            emptyDescription="When you start a run, it is queued, picked up by the worker, and its results appear here."
          />
        </Card>
      </div>
    </>
  );
}