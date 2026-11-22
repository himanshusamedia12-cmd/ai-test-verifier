import PageHeader from "@/components/ui/PageHeader";

export default function BugAnalyzerPage() {
  return (
    <>
      <PageHeader
        title="Bug Analyzer"
        description="Analyze errors, stack traces and logs for likely causes."
      />
      <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
        The Bug Analyzer will be built in Phase 4.
      </div>
    </>
  );
}