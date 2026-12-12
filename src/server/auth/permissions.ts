export const roles = ["admin", "reviewer", "uploader"] as const;
export type Role = (typeof roles)[number];

export const permissions = ["document:upload", "document:review", "user:manage"] as const;
export type Permission = (typeof permissions)[number];

const rolePermissions: Record<Role, readonly Permission[]> = {
  admin: ["document:upload", "document:review", "user:manage"],
  reviewer: ["document:review"],
  uploader: ["document:upload"],
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (roles as readonly string[]).includes(value);
}

/** Deny by default: a missing or unknown role has no permissions. */
export function hasPermission(role: unknown, permission: Permission): boolean {
  if (!isRole(role)) return false;
  return rolePermissions[role].includes(permission);
}

export type AccessDecision = "unauthenticated" | "forbidden" | "allowed";

/** Pure access decision: no session means unauthenticated, otherwise check the permission. */
export function decideAccess(
  user: { role?: unknown } | null | undefined,
  permission: Permission,
): AccessDecision {
  if (!user) return "unauthenticated";
  return hasPermission(user.role, permission) ? "allowed" : "forbidden";
}
