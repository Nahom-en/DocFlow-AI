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
