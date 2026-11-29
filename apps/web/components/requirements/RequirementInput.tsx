"use client";

import Button from "@/components/ui/Button";

const MAX_LENGTH = 5000;
const MIN_LENGTH = 10;

type Project = { id: string; name: string };

type RequirementInputProps = {
  projects: Project[];
  projectId: string;
  onProjectChange: (id: string) => void;
  text: string;
  onTextChange: (text: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  error: string | null;
};

const fieldStyles =
  "w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 disabled:bg-gray-50";

export default function RequirementInput({
  projects,
  projectId,
  onProjectChange,
  text,
  onTextChange,
  onAnalyze,
  isLoading,
  error,
}: RequirementInputProps) {
  const canAnalyze =
    !isLoading && projectId !== "" && text.trim().length >= MIN_LENGTH;

  return (
    <div>
      <label
        htmlFor="project"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        Project
      </label>
      <select
        id="project"
        value={projectId}
        onChange={(e) => onProjectChange(e.target.value)}
        disabled={isLoading}
        className={`${fieldStyles} mb-4`}
      >
        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.name}
          </option>
        ))}
      </select>

      <label
        htmlFor="requirements"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        Software requirements
      </label>
      <textarea
        id="requirements"
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        maxLength={MAX_LENGTH}
        rows={12}
        disabled={isLoading}
        placeholder="Example: Users can sign up with an email and a password. The password must be at least 8 characters."
        className={fieldStyles}
      />

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {text.length} / {MAX_LENGTH} characters
        </span>
        <Button onClick={onAnalyze} disabled={!canAnalyze}>
          {isLoading ? "Analyzing..." : "Analyze requirements"}
        </Button>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Your requirements are sent to an AI provider (Gemini) for analysis. Do
        not include passwords or other secrets.
      </p>
    </div>
  );
}