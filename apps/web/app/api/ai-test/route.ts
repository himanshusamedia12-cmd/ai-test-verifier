import { NextResponse } from "next/server";
import { callAI } from "@/lib/ai/callAI";
import { AIError } from "@/lib/ai/errors";

export async function GET() {
  try {
    const result = await callAI(
      "requirement_analysis",
      'Reply ONLY with this JSON: {"message": "hello from Gemini"}'
    );
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof AIError) {
      return NextResponse.json(
        { error: error.code, message: error.message },
        { status: 502 }
      );
    }
    throw error;
  }
}