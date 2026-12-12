import Link from "next/link";
import { AuthForm } from "@/components/ui/AuthForm";

export default function LoginPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-20 px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold text-center mb-2">Welcome back</h1>
        <p className="text-zinc-500 text-center mb-8">
          Sign in to your account to view your safety records.
        </p>
        <AuthForm mode="login" />
        <p className="text-sm text-zinc-500 text-center mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-zinc-900 font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
