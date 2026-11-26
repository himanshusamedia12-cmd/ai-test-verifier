"use client";

import { useActionState } from "react";
import Button from "@/components/ui/Button";
import {
  createProject,
  type CreateProjectState,
} from "@/app/(dashboard)/projects/actions";

const inputClass =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200";

const initialState: CreateProjectState = {};

export default function CreateProjectForm() {
  const [state, formAction, pending] = useActionState(
    createProject,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
          Project name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={100}
          placeholder="Online shop checkout"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-gray-700">
          Description (optional)
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          maxLength={500}
          placeholder="What does this application do?"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="target_url" className="mb-1.5 block text-sm font-medium text-gray-700">
          Web application URL (optional)
        </label>
        <input
          id="target_url"
          name="target_url"
          type="url"
          placeholder="https://your-app.example.com"
          className={inputClass}
        />
        <p className="mt-1 text-xs text-gray-500">
          Used later for automated browser tests.
        </p>
      </div>

      {state.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}
      {state.success && (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
          Project created.
        </p>
      )}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Creating..." : "Create project"}
      </Button>
    </form>
  );
}