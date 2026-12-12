import { useTranslations } from "next-intl";

/**
 * Fixed emergency banner — pinned to the top of every page.
 * Always visible, tappable to dial 111 on mobile.
 */
export function EmergencyBanner() {
  const t = useTranslations("banner");

  return (
    <a
      href="tel:111"
      className="fixed top-0 left-0 right-0 z-50 block w-full bg-red-600 text-white text-center px-4 py-2.5 text-sm sm:text-base font-semibold tracking-wide hover:bg-red-700 active:bg-red-800 transition-colors"
    >
      🚨 {t("emergency")}
    </a>
  );
}
