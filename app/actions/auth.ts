"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import {
  signUpUser,
  signInUser,
  createUserSession,
  destroySession,
} from "@/lib/auth";
import type { FormState } from "@/types";

const SignupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").trim(),
  email: z.email("Please enter a valid email.").trim(),
  password: z
    .string()
    .min(8, "Be at least 8 characters long")
    .regex(/[a-zA-Z]/, "Contain at least one letter.")
    .regex(/[0-9]/, "Contain at least one number.")
    .trim(),
});

const LoginSchema = z.object({
  email: z.email("Please enter a valid email.").trim(),
  password: z.string().min(1, "Password is required.").trim(),
});

export async function signup(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const validated = SignupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors };
  }

  const result = await signUpUser(
    validated.data.name,
    validated.data.email,
    validated.data.password,
  );

  if ("error" in result) {
    return { message: result.error };
  }

  await createUserSession(result.id);
  redirect("/");
}

export async function login(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const validated = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors };
  }

  const result = await signInUser(validated.data.email, validated.data.password);

  if ("error" in result) {
    return { message: result.error };
  }

  await createUserSession(result.id);
  redirect("/");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/login");
}
