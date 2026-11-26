"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type CreateProjectState = {
  error?: string;
  success?: boolean;
};

export async function createProject(
  _prevState: CreateProjectState,
  formData: FormData
): Promise<CreateProjectState> {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const targetUrl = String(formData.get("target_url") ?? "").trim();

  if (!name) {
    return { error: "Project name is required." };
  }
  if (name.length > 100) {
    return { error: "Project name must be 100 characters or fewer." };
  }
  if (description.length > 500) {
    return { error: "Description must be 500 characters or fewer." };
  }
  if (targetUrl) {
    try {
      const url = new URL(targetUrl);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        throw new Error("Unsupported protocol");
      }
    } catch {
      return { error: "Enter a valid URL starting with http:// or https://" };
    }
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (!userId) {
    return { error: "You must be logged in to create a project." };
  }

  const { error } = await supabase.from("projects").insert({
    user_id: userId,
    name,
    description: description || null,
    target_url: targetUrl || null,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/projects");
  return { success: true };
}

export async function deleteProject(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  // RLS only lets you delete your own projects.
  await supabase.from("projects").delete().eq("id", id);

  revalidatePath("/projects");
}