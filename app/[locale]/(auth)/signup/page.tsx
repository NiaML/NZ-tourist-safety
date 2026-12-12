import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AuthForm } from "@/components/ui/AuthForm";

export default function SignupPage() {
  const t = useTranslations("auth");

  return (
    <div className="flex flex-1 flex-col items-center justify-center py-20 px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold text-center mb-2">
          {t("signupTitle")}
        </h1>
        <p className="text-zinc-500 text-center mb-8">
          {t("signupSubtitle")}
        </p>
        <AuthForm mode="signup" />
        <p className="text-sm text-zinc-500 text-center mt-6">
          {t("hasAccount")}{" "}
          <Link href="/login" className="text-zinc-900 font-medium hover:underline">
            {t("signInLink")}
          </Link>
        </p>
      </div>
    </div>
  );
}
