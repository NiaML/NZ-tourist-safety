import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("errors");

  return (
    <div className="flex flex-1 flex-col items-center justify-center py-20 px-4">
      <h1 className="text-4xl font-semibold mb-2">{t("notFoundTitle")}</h1>
      <p className="text-zinc-500 mb-6">{t("notFoundDesc")}</p>
      <Link
        href="/"
        className="rounded-lg bg-zinc-900 text-white px-4 py-2 text-sm font-medium hover:opacity-90"
      >
        {t("notFoundCta")}
      </Link>
    </div>
  );
}
