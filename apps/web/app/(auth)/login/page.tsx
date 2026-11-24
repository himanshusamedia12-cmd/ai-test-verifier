import AuthForm from "@/components/auth/AuthForm";

export default function LoginPage() {
  return (
    <>
      <h1 className="text-xl font-semibold text-gray-900">Log in</h1>
      <p className="mb-6 mt-1 text-sm text-gray-500">
        Welcome back. Enter your details to continue.
      </p>
      <AuthForm mode="login" />
    </>
  );
}