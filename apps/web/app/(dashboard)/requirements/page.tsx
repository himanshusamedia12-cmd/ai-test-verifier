import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import RequirementInput from "@/components/requirements/RequirementInput";

export default function RequirementsPage() {
  return (
    <>
      <PageHeader
        title="Requirements"
        description="Enter software requirements and get a structured AI analysis."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card
          title="Your requirements"
          description="Paste or type what the software should do."
        >
          <RequirementInput />
        </Card>
        <Card
          title="Analysis summary"
          description="Features, business rules, gaps and edge cases."
          action={<StatusBadge label="AI suggestion" tone="info" />}
        >
          <EmptyState
            title="No analysis yet"
            description="Enter your requirements and click Analyze. The summary will list features, business rules, missing requirements, ambiguities and edge cases."
          />
        </Card>
      </div>
    </>
  );
}