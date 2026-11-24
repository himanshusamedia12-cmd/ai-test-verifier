import AuthForm from "@/components/auth/AuthForm";

export default function SignupPage() {
  return (
    <>
      <h1 className="text-xl font-semibold text-gray-900">Create your account</h1>
      <p className="mb-6 mt-1 text-sm text-gray-500">
        Start analyzing requirements and verifying bug fixes.
      </p>
      <AuthForm mode="signup" />
    </>
  );
}