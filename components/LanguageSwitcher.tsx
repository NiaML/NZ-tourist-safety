"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-1 text-xs">
      <button
        onClick={() => switchLocale("en")}
        className={`px-2 py-0.5 rounded ${
          locale === "en"
            ? "bg-zinc-900 text-white"
            : "text-zinc-500 hover:text-zinc-900"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => switchLocale("zh")}
        className={`px-2 py-0.5 rounded ${
          locale === "zh"
            ? "bg-zinc-900 text-white"
            : "text-zinc-500 hover:text-zinc-900"
        }`}
      >
        中文
      </button>
    </div>
  );
}
