import Link from "next/link";
import { AuthForm } from "@/components/ui/AuthForm";

export default function SignupPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-20 px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold text-center mb-2">
          Create your account
        </h1>
        <p className="text-zinc-500 text-center mb-8">
          Register to start tracking your safety test results.
        </p>
        <AuthForm mode="signup" />
        <p className="text-sm text-zinc-500 text-center mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-zinc-900 font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
