import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function CoursePage() {
  const t = useTranslations("course");

  const sections = [
    {
      href: "/course/practice",
      title: t("practiceTitle"),
      desc: t("practiceDesc"),
      icon: "📝",
    },
    {
      href: "/course/test",
      title: t("testTitle"),
      desc: t("testDesc"),
      icon: "🎯",
    },
    {
      href: "/course/drive",
      title: t("driveTitle"),
      desc: t("driveDesc"),
      icon: "🚗",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900">
          {t("backHome")}
        </Link>
      </header>

      <section className="px-6 pt-4 pb-8">
        <h1 className="text-2xl font-bold text-zinc-900">{t("title")}</h1>
        <p className="text-sm text-zinc-500 mt-1">{t("subtitle")}</p>
      </section>

      <section className="flex-1 px-4 pb-12">
        <div className="flex flex-col gap-4 max-w-md mx-auto">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="block rounded-xl border border-zinc-200 bg-white p-5 hover:border-zinc-400 hover:shadow-sm transition-all active:scale-[0.98]"
            >
              <span className="text-2xl">{s.icon}</span>
              <h2 className="text-lg font-semibold text-zinc-900 mt-2">
                {s.title}
              </h2>
              <p className="text-sm text-zinc-500 mt-1">{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
