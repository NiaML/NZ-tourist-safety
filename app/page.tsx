import Link from "next/link";
import { APP_NAME } from "@/lib/constants";
import { EmergencyContacts } from "@/components/EmergencyContacts";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* ── Header (mobile-first, minimal) ──────────────────────────── */}
      <header className="flex items-center justify-between px-4 py-3">
        <span className="font-bold text-base text-zinc-900">{APP_NAME}</span>
        <nav className="flex items-center gap-3 text-sm">
          <Link
            href="/login"
            className="text-zinc-600 hover:text-zinc-900 py-1"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-zinc-900 text-white px-4 py-1.5 font-medium hover:bg-zinc-700"
          >
            Sign up
          </Link>
        </nav>
      </header>

      {/* ── Hero (full viewport height on mobile) ────────────────────── */}
      <section className="flex flex-1 flex-col justify-center px-6 py-12">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 leading-tight">
          Stay Safe in{" "}
          <span className="text-red-600">New Zealand</span>
        </h1>
        <p className="mt-4 text-base text-zinc-600 leading-relaxed">
          Essential safety information for tourists — bush walks, beach
          hazards, road rules, and emergency contacts across Aotearoa.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/signup"
            className="w-full rounded-full bg-zinc-900 text-white text-center py-3.5 font-medium text-base hover:bg-zinc-700 active:scale-[0.98] transition"
          >
            Get Started
          </Link>
          <a
            href="tel:111"
            className="w-full rounded-full border-2 border-red-600 text-red-600 text-center py-3.5 font-medium text-base hover:bg-red-50 active:scale-[0.98] transition"
          >
            🚨 Call 111 Now
          </a>
        </div>
      </section>

      {/* ── Emergency contacts (reusable component) ──────────────────── */}
      <EmergencyContacts />

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <footer className="px-4 py-6 text-center text-xs text-zinc-400 border-t border-zinc-100">
        {APP_NAME} · Safety guidance for travellers in NZ
      </footer>
    </div>
  );
}
