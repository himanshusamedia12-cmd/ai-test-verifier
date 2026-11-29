export type AIErrorCode =
  | "missing_key"
  | "rate_limited"
  | "provider_unavailable"
  | "empty_response"
  | "provider_error";

export class AIError extends Error {
  code: AIErrorCode;

  constructor(code: AIErrorCode, message: string) {
    super(message);
    this.name = "AIError";
    this.code = code;
  }
}