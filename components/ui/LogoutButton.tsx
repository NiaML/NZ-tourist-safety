import { logout } from "@/app/actions/auth";

export function LogoutButton() {
  return (
    <form action={logout}>
      <button
        type="submit"
        className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
      >
        Sign out
      </button>
    </form>
  );
}
