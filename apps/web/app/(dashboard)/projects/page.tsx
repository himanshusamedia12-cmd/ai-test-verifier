import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import CreateProjectForm from "@/components/projects/CreateProjectForm";
import { createClient } from "@/lib/supabase/server";
import { deleteProject } from "./actions";

export default async function ProjectsPage() {
  const supabase = await createClient();
  const { data: projects, error } = await supabase
    .from("projects")
    .select("id, name, description, target_url, created_at")
    .order("created_at", { ascending: false });

  return (
    <>
      <PageHeader
        title="Projects"
        description="Each project groups its own requirements, test cases, test runs and bugs."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <Card title="New project">
          <CreateProjectForm />
        </Card>

        <Card title="Your projects">
          {error ? (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              Could not load projects: {error.message}
            </p>
          ) : projects && projects.length > 0 ? (
            <ul className="divide-y divide-gray-100">
              {projects.map((project) => (
                <li
                  key={project.id}
                  className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900">{project.name}</p>
                    {project.description && (
                      <p className="mt-0.5 text-sm text-gray-500">
                        {project.description}
                      </p>
                    )}
                    {project.target_url && (
                      <p className="mt-0.5 truncate text-xs text-purple-700">
                        {project.target_url}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-gray-400">
                      Created{" "}
                      {new Date(project.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <form action={deleteProject}>
                    <input type="hidden" name="id" value={project.id} />
                    <Button type="submit" variant="secondary">
                      Delete
                    </Button>
                  </form>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              title="No projects yet"
              description="Create your first project to start adding requirements and test cases."
            />
          )}
        </Card>
      </div>
    </>
  );
}
