import Link from "next/link";
import { headers } from "next/headers";
import { auth } from "@/server/auth/auth";
import { SignOutButton } from "@/components/sign-out-button";

export async function SiteHeader() {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <header className="border-b border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="text-base font-semibold tracking-tight">
          DocFlow
        </Link>

        {session ? (
          <div className="flex items-center gap-3">
            <div className="text-right text-sm leading-tight">
              <p className="font-medium">{session.user.name}</p>
              <p className="text-xs capitalize text-neutral-500 dark:text-neutral-400">
                {session.user.role}
              </p>
            </div>
            <SignOutButton />
          </div>
        ) : (
          <nav className="flex items-center gap-3 text-sm">
            <Link href="/sign-in" className="font-medium hover:underline">
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="rounded-lg bg-indigo-600 px-3 py-1.5 font-medium text-white transition hover:bg-indigo-500"
            >
              Create account
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
