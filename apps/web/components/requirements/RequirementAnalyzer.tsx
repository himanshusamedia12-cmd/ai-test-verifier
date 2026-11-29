"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import RequirementInput from "@/components/requirements/RequirementInput";
import SummaryView from "@/components/requirements/SummaryView";
import type { RequirementSummary } from "@/lib/ai/schemas/requirementSummary";

type Project = { id: string; name: string };

type RequirementAnalyzerProps = {
  projects: Project[];
};

export default function RequirementAnalyzer({
  projects,
}: RequirementAnalyzerProps) {
  const [projectId, setProjectId] = useState(projects[0]?.id ?? "");
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<RequirementSummary | null>(null);

  async function handleAnalyze() {
    setIsLoading(true);
    setError(null);
    setSummary(null);

    try {
      const response = await fetch("/api/requirements/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, text }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      setSummary(data.requirement.summary);
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card
        title="Your requirements"
        description="Paste or type what the software should do."
      >
        <RequirementInput
          projects={projects}
          projectId={projectId}
          onProjectChange={setProjectId}
          text={text}
          onTextChange={setText}
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
          error={error}
        />
      </Card>

      <Card
        title="Analysis summary"
        description="Features, business rules, gaps and edge cases."
        action={<StatusBadge label="AI suggestion" tone="info" />}
      >
        {isLoading ? (
          <EmptyState
            title="Analyzing your requirements..."
            description="This usually takes a few seconds."
          />
        ) : summary ? (
          <SummaryView summary={summary} />
        ) : (
          <EmptyState
            title="No analysis yet"
            description="Enter your requirements and click Analyze. The summary will list features, business rules, missing requirements, ambiguities and edge cases."
          />
        )}
      </Card>
    </div>
  );
}