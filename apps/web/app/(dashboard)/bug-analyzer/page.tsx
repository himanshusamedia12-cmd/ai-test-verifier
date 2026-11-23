import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import BugInput from "@/components/bugs/BugInput";

export default function BugAnalyzerPage() {
  return (
    <>
      <PageHeader
        title="Bug Analyzer"
        description="Analyze errors, stack traces and logs for likely causes."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card
          title="Describe the problem"
          description="Add whatever you have. Every field is optional."
        >
          <BugInput />
        </Card>

        <div className="space-y-6">
          <Card
            title="Possible causes"
            description="An explanation of what might be wrong."
            action={<StatusBadge label="AI suggestion" tone="info" />}
          >
            <EmptyState
              title="No analysis yet"
              description="AI explanations are suggestions. They are not confirmed findings."
            />
          </Card>
          <Card
            title="Code checks"
            description="Results from ESLint and TypeScript."
            action={<StatusBadge label="Confirmed" tone="success" />}
          >
            <EmptyState
              title="No checks run yet"
              description="Confirmed findings come from real tool runs, never from the AI."
            />
          </Card>
        </div>
      </div>
    </>
  );
}