"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

const MAX_LENGTH = 5000;

export default function RequirementInput() {
  const [text, setText] = useState("");

  return (
    <div>
      <label
        htmlFor="requirements"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        Software requirements
      </label>
      <textarea
        id="requirements"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={MAX_LENGTH}
        rows={12}
        placeholder="Example: Users can sign up with an email and a password. The password must be at least 8 characters."
        className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
      />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {text.length} / {MAX_LENGTH} characters
        </span>
        <Button disabled={text.trim().length === 0}>
          Analyze requirements
        </Button>
      </div>
    </div>
  );
}