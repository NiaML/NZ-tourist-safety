import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-20 px-4">
      <h1 className="text-4xl font-semibold mb-2">404</h1>
      <p className="text-zinc-500 mb-6">This page could not be found.</p>
      <Link
        href="/"
        className="rounded-lg bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90"
      >
        Go home
      </Link>
    </div>
  );
}
