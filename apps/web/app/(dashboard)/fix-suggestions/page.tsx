import PageHeader from "@/components/ui/PageHeader";

export default function FixSuggestionsPage() {
  return (
    <>
      <PageHeader
        title="Fix Suggestions"
        description="Review AI-proposed code changes side by side."
      />
      <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
        Fix suggestions will be built in Phase 4.
      </div>
    </>
  );
}