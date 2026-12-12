import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/server/auth/auth";
import { decideAccess, type Permission } from "@/server/auth/permissions";

export async function getSessionUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
}

/** Redirects signed-out visitors to sign-in. Returns whether the user holds the permission. */
export async function requirePermission(permission: Permission) {
  const user = await getSessionUser();
  if (!user) redirect("/sign-in");
  return { user, allowed: decideAccess(user, permission) === "allowed" };
}
