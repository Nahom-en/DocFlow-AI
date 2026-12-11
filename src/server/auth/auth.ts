import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { env } from "@/env";
import { db } from "@/server/db";
import * as schema from "@/server/db/schema";

export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: "pg", schema }),
  user: {
    modelName: "users",
    additionalFields: {
      role: {
        type: ["admin", "reviewer", "uploader"],
        required: false,
        defaultValue: "uploader",
        input: false, // server-owned: clients can never choose their own role
      },
    },
  },
  emailAndPassword: { enabled: true },
  advanced: { database: { generateId: "uuid" } },
});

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
