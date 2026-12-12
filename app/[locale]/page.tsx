import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { APP_NAME } from "@/lib/constants";
import { EmergencyContacts } from "@/components/EmergencyContacts";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function Home() {
  const t = useTranslations("home");
  const tNav = useTranslations("nav");

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-4 py-3">
        <span className="font-bold text-base text-zinc-900">{APP_NAME}</span>
        <nav className="flex items-center gap-3 text-sm">
          <LanguageSwitcher />
          <Link
            href="/login"
            className="text-zinc-600 hover:text-zinc-900 py-1"
          >
            {tNav("signIn")}
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-zinc-900 text-white px-4 py-1.5 font-medium hover:bg-zinc-700"
          >
            {tNav("signUp")}
          </Link>
        </nav>
      </header>

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="flex flex-1 flex-col justify-center px-6 py-12">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 leading-tight">
          {t("heroTitle")}
        </h1>
        <p className="mt-4 text-base text-zinc-600 leading-relaxed">
          {t("heroSubtitle")}
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/signup"
            className="w-full rounded-full bg-zinc-900 text-white text-center py-3.5 font-medium text-base hover:bg-zinc-700 active:scale-[0.98] transition"
          >
            {t("ctaGetStarted")}
          </Link>
          <a
            href="tel:111"
            className="w-full rounded-full border-2 border-red-600 text-red-600 text-center py-3.5 font-medium text-base hover:bg-red-50 active:scale-[0.98] transition"
          >
            {t("ctaCall111")}
          </a>
        </div>
      </section>

      {/* ── Emergency contacts ────────────────────────────────────── */}
      <EmergencyContacts />

      {/* ── Defensive driving course entry ────────────────────────── */}
      <section className="w-full px-4 py-10">
        <Link
          href="/course"
          className="block max-w-md mx-auto rounded-xl border border-zinc-200 bg-white p-5 hover:border-zinc-400 hover:shadow-sm transition-all active:scale-[0.98]"
        >
          <h2 className="text-lg font-semibold text-zinc-900">
            {t("courseSection.title")}
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            {t("courseSection.subtitle")}
          </p>
          <span className="inline-block mt-3 text-sm font-medium text-zinc-900">
            {t("courseSection.cta")} →
          </span>
        </Link>
      </section>

      {/* ── Emergency wallpaper entry ─────────────────────────────── */}
      <section className="w-full px-4 pb-10">
        <Link
          href="/wallpaper"
          className="block max-w-md mx-auto rounded-xl border border-zinc-200 bg-white p-5 hover:border-zinc-400 hover:shadow-sm transition-all active:scale-[0.98]"
        >
          <h2 className="text-lg font-semibold text-zinc-900">
            {t("wallpaperSection.title")}
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            {t("wallpaperSection.subtitle")}
          </p>
          <span className="inline-block mt-3 text-sm font-medium text-zinc-900">
            {t("wallpaperSection.cta")} →
          </span>
        </Link>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer className="px-4 py-6 text-center text-xs text-zinc-400 border-t border-zinc-100">
        {APP_NAME} · {t("footer")}
      </footer>
    </div>
  );
}
