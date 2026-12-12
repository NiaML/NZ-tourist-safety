"use client";

import { useActionState } from "react";
import { login, signup } from "@/app/actions/auth";

type AuthFormProps = {
  mode: "login" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
  const isLogin = mode === "login";
  const action = isLogin ? login : signup;
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-sm mx-auto">
      {!isLogin && (
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Jane Doe"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
          />
          {state?.errors?.name && (
            <p className="text-red-600 text-xs mt-1">{state.errors.name}</p>
          )}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="jane@example.com"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
        {state?.errors?.email && (
          <p className="text-red-600 text-xs mt-1">{state.errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium mb-1">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
        {state?.errors?.password && (
          <div className="text-red-600 text-xs mt-1">
            <p>Password must:</p>
            <ul className="list-disc list-inside">
              {state.errors.password.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {state?.message && (
        <p className="text-red-600 text-sm text-center">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
      </button>
    </form>
  );
}
