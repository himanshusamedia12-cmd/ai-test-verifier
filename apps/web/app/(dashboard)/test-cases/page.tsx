import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import DataTable from "@/components/ui/DataTable";

export default function TestCasesPage() {
  return (
    <>
      <PageHeader
        title="Test Cases"
        description="Generate, edit, save and export test cases."
      />
      <Card
        title="Test case list"
        description="Test cases are AI suggestions until you run them."
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" disabled>Export CSV</Button>
            <Button variant="secondary" disabled>Export Markdown</Button>
            <Button disabled>Generate test cases</Button>
          </div>
        }
      >
        <div className="mb-4 flex flex-wrap gap-2">
          <StatusBadge label="Positive" tone="success" />
          <StatusBadge label="Negative" tone="danger" />
          <StatusBadge label="Boundary" tone="warning" />
          <StatusBadge label="Error" tone="neutral" />
        </div>
        <DataTable
          columns={["ID", "Scenario", "Type", "Priority", "Input data", "Expected result", "Status"]}
          emptyTitle="No test cases yet"
          emptyDescription="Analyze your requirements first, then generate positive, negative, boundary and error test cases here."
        />
      </Card>
    </>
  );
}