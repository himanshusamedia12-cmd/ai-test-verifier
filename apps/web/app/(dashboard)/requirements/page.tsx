import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import RequirementAnalyzer from "@/components/requirements/RequirementAnalyzer";
import { createClient } from "@/lib/supabase/server";

export default async function RequirementsPage() {
  const supabase = await createClient();

  // Row Level Security makes this return only the logged-in user's projects.
  const { data: projects } = await supabase
    .from("projects")
    .select("id, name")
    .order("created_at", { ascending: false });

  return (
    <>
      <PageHeader
        title="Requirements"
        description="Enter software requirements and get a structured AI analysis."
      />

      {!projects || projects.length === 0 ? (
        <Card title="Create a project first">
          <EmptyState
            title="No projects yet"
            description="Requirements are saved inside a project. Create one on the Projects page, then come back here."
          />
          <div className="mt-4 text-center">
            <Link
              href="/projects"
              className="inline-flex rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
            >
              Go to Projects
            </Link>
          </div>
        </Card>
      ) : (
        <RequirementAnalyzer projects={projects} />
      )}
    </>
  );
}