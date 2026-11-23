"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

type FieldKey = "error" | "trace" | "code";

const fields: { key: FieldKey; label: string; placeholder: string; rows: number }[] = [
  { key: "error", label: "Error message", placeholder: "TypeError: Cannot read properties of undefined", rows: 3 },
  { key: "trace", label: "Stack trace or logs", placeholder: "Paste the stack trace or log output here", rows: 5 },
  { key: "code", label: "Code", placeholder: "Paste the code that causes the problem", rows: 7 },
];

const fieldClass =
  "w-full rounded-lg border border-gray-300 p-3 font-mono text-xs text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200";

export default function BugInput() {
  const [values, setValues] = useState<Record<FieldKey, string>>({
    error: "",
    trace: "",
    code: "",
  });

  const canAnalyze = Object.values(values).some((v) => v.trim().length > 0);

  return (
    <div className="space-y-4">
      {fields.map((field) => (
        <div key={field.key}>
          <label
            htmlFor={field.key}
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            {field.label}
          </label>
          <textarea
            id={field.key}
            rows={field.rows}
            value={values[field.key]}
            onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
            placeholder={field.placeholder}
            className={fieldClass}
          />
        </div>
      ))}

      <div>
        <label
          htmlFor="screenshot"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Screenshot (optional)
        </label>
        <input
          id="screenshot"
          type="file"
          accept="image/*"
          className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-purple-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-purple-700 hover:file:bg-purple-100"
        />
      </div>

      <div className="flex justify-end">
        <Button disabled={!canAnalyze}>Analyze bug</Button>
      </div>
    </div>
  );
}