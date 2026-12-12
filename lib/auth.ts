import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db, sessions, users } from "@/lib/db";
import type { SafeUser } from "@/types";

const SESSION_COOKIE_NAME = "session";
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// ── Password hashing (scrypt) ─────────────────────────

export function hashPassword(password: string): {
  hash: string;
  salt: string;
} {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return { hash, salt };
}

export function verifyPassword(
  password: string,
  hash: string,
  salt: string,
): boolean {
  const candidateHash = scryptSync(password, salt, 64);
  const storedHash = Buffer.from(hash, "hex");
  return timingSafeEqual(candidateHash, storedHash);
}

function toSafeUser(
  row: typeof users.$inferSelect,
): Omit<typeof users.$inferSelect, "passwordHash" | "passwordSalt"> {
  const { passwordHash: _ph, passwordSalt: _ps, ...safe } = row;
  return safe;
}

// ── User operations ────────────────────────────────────

export async function signUpUser(
  name: string,
  email: string,
  password: string,
): Promise<SafeUser | { error: string }> {
  const existing = await db.query.users.findFirst({
    where: eq(users.email, email),
  });
  if (existing) {
    return { error: "An account with this email already exists." };
  }

  const { hash, salt } = hashPassword(password);
  const inserted = await db
    .insert(users)
    .values({ name, email, passwordHash: hash, passwordSalt: salt })
    .returning()
    .then((rows) => rows[0]);

  return toSafeUser(inserted);
}

export async function signInUser(
  email: string,
  password: string,
): Promise<SafeUser | { error: string }> {
  const user = await db.query.users.findFirst({
    where: eq(users.email, email),
  });
  if (!user) {
    return { error: "Invalid email or password." };
  }

  if (!verifyPassword(password, user.passwordHash, user.passwordSalt)) {
    return { error: "Invalid email or password." };
  }

  return toSafeUser(user);
}

// ── Session management ──────────────────────────────────

export async function createUserSession(userId: string): Promise<string> {
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  const inserted = await db
    .insert(sessions)
    .values({ userId, expiresAt })
    .returning()
    .then((rows) => rows[0]);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, inserted.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });

  return inserted.id;
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (sessionId) {
    await db.delete(sessions).where(eq(sessions.id, sessionId));
  }

  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionId) return null;

  const session = await db.query.sessions.findFirst({
    where: eq(sessions.id, sessionId),
  });
  if (!session) return null;

  if (new Date(session.expiresAt) < new Date()) {
    await db.delete(sessions).where(eq(sessions.id, sessionId));
    cookieStore.delete(SESSION_COOKIE_NAME);
    return null;
  }

  const user = await db.query.users.findFirst({
    where: eq(users.id, session.userId),
  });
  if (!user) return null;

  return toSafeUser(user);
}
