import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";

const codeClass =
  "min-h-48 overflow-x-auto rounded-lg bg-gray-900 p-4 font-mono text-xs text-gray-400";

export default function FixSuggestionsPage() {
  return (
    <>
      <PageHeader
        title="Fix Suggestions"
        description="Review AI-proposed code changes side by side."
      />
      <div className="space-y-6">
        <Card
          title="Suggested change"
          action={<StatusBadge label="AI suggestion" tone="info" />}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-medium text-gray-700">Original code</p>
              <pre className={codeClass}>{"// Your original code will appear here"}</pre>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-gray-700">Proposed code</p>
              <pre className={codeClass}>{"// The AI-proposed code will appear here"}</pre>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-gray-500">
              Suggestions are never applied automatically. You copy them and decide.
            </p>
            <div className="flex gap-2">
              <Button variant="secondary" disabled>Dismiss</Button>
              <Button disabled>Copy suggestion</Button>
            </div>
          </div>
        </Card>

        <Card title="Why this change might help" description="An explanation of the suggested fix.">
          <EmptyState
            title="No suggestion yet"
            description="Analyze a bug first. The AI will explain why its proposed change might solve the problem."
          />
        </Card>
      </div>
    </>
  );
}