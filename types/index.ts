export type ApiSuccess<T> = {
  data: T;
  error?: never;
};

export type ApiFailure = {
  data?: never;
  error: {
    code: string;
    message: string;
  };
};

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;

export type HealthCheck = {
  status: "ok" | "degraded";
  timestamp: string;
};

// ── Auth ──────────────────────────────────────────────

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: Date;
};

export type Session = {
  id: string;
  userId: string;
  expiresAt: Date;
};

export type SafeUser = Omit<User, "passwordHash" | "passwordSalt">;

// ── Form State ────────────────────────────────────────

export type FormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
    }
  | undefined;
