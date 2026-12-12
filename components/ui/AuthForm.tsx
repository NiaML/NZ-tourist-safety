"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { login, signup } from "@/app/actions/auth";

type AuthFormProps = {
  mode: "login" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
  const t = useTranslations("auth");
  const isLogin = mode === "login";
  const action = isLogin ? login : signup;
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-sm mx-auto">
      {!isLogin && (
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            {t("nameLabel")}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
          />
          {state?.errors?.name && (
            <p className="text-red-600 text-xs mt-1">{state.errors.name}</p>
          )}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          {t("emailLabel")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
        {state?.errors?.email && (
          <p className="text-red-600 text-xs mt-1">{state.errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium mb-1">
          {t("passwordLabel")}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
        {state?.errors?.password && (
          <div className="text-red-600 text-xs mt-1">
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
        className="rounded-lg bg-zinc-900 text-white px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50"
      >
        {pending
          ? "..."
          : isLogin
            ? t("signInButton")
            : t("signUpButton")}
      </button>
    </form>
  );
}
