import PageHeader from "@/components/ui/PageHeader";

export default function TestCasesPage() {
  return (
    <>
      <PageHeader
        title="Test Cases"
        description="Generate, edit, save and export test cases."
      />
      <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
        The Test Case Generator will be built in Phase 3.
      </div>
    </>
  );
}