function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key];
  if (value === undefined || value === "") {
    if (defaultValue === undefined) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
    return defaultValue;
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  appUrl: getEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000"),
  appName: getEnv("NEXT_PUBLIC_APP_NAME", "NZ Tourist Safety Guide"),
} as const;
