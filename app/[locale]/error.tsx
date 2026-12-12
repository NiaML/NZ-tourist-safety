"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("errors");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center py-20 px-4">
      <h1 className="text-2xl font-semibold mb-2">{t("somethingWrong")}</h1>
      <p className="text-zinc-500 mb-6 text-center max-w-md">
        {t("somethingWrongDesc")}
      </p>
      <button
        onClick={reset}
        className="rounded-lg bg-zinc-900 text-white px-4 py-2 text-sm font-medium hover:opacity-90"
      >
        {t("tryAgain")}
      </button>
    </div>
  );
}
