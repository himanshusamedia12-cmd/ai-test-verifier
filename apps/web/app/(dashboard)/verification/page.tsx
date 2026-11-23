import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";

const inputClass =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200";

export default function VerificationPage() {
  return (
    <>
      <PageHeader
        title="Verification"
        description="Compare test results before and after a fix."
      />
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Report a bug" description="Describe the bug and how to reproduce it.">
            <div className="space-y-4">
              <div>
                <label htmlFor="bug-title" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Bug title
                </label>
                <input id="bug-title" type="text" placeholder="Login fails with a valid password" className={inputClass} />
              </div>
              <div>
                <label htmlFor="bug-steps" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Reproduction steps
                </label>
                <textarea id="bug-steps" rows={6} placeholder={"1. Open the login page\n2. Enter a valid email and password\n3. Click Log in"} className={inputClass} />
              </div>
              <div className="flex justify-end">
                <Button disabled>Save bug report</Button>
              </div>
            </div>
          </Card>

          <Card title="Possible outcomes" description="Decided only by comparing real test runs.">
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <StatusBadge label="Appears fixed" tone="success" />
                <span>The failing test now passes after the fix.</span>
              </li>
              <li className="flex items-start gap-3">
                <StatusBadge label="Remains reproducible" tone="danger" />
                <span>The same test still fails after the fix.</span>
              </li>
              <li className="flex items-start gap-3">
                <StatusBadge label="Could not be verified" tone="warning" />
                <span>A run could not complete, so the result is unclear.</span>
              </li>
            </ul>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card title="Before the fix">
            <EmptyState title="No result saved" description="Run the tests before fixing the bug to save the failing result." />
          </Card>
          <Card title="After the fix">
            <EmptyState title="No result yet" description="Run the same tests after your fix to compare." />
          </Card>
        </div>
      </div>
    </>
  );
}