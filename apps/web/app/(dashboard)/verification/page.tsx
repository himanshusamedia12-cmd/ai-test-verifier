import PageHeader from "@/components/ui/PageHeader";

export default function VerificationPage() {
  return (
    <>
      <PageHeader
        title="Verification"
        description="Compare test results before and after a fix."
      />
      <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
        Bug verification will be built in Phase 6.
      </div>
    </>
  );
}