import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function DrivePage() {
  const t = useTranslations("course");

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="flex items-center justify-between px-4 py-3">
        <Link href="/course" className="text-sm text-zinc-600 hover:text-zinc-900">
          ← {t("backToCourse")}
        </Link>
      </header>

      <section className="px-6 pt-4 pb-6">
        <h1 className="text-2xl font-bold text-zinc-900">{t("driveTitle")}</h1>
        <p className="text-sm text-zinc-500 mt-1">{t("driveSubtitle")}</p>
      </section>

      {/* Three.js canvas placeholder */}
      <section className="flex-1 px-4">
        <div
          id="three-canvas-container"
          className="w-full h-[60vh] rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50 flex items-center justify-center"
        >
          <p className="text-zinc-400 text-sm text-center px-6">
            {t("gamePlaceholder")}
          </p>
        </div>
      </section>
    </div>
  );
}
