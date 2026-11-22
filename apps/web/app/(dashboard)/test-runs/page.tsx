import PageHeader from "@/components/ui/PageHeader";

export default function TestRunsPage() {
  return (
    <>
      <PageHeader
        title="Test Runs"
        description="Run automated tests and review real execution results."
      />
      <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
        Automated test execution will be built in Phase 5.
      </div>
    </>
  );
}