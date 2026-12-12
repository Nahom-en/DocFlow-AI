import { z } from "zod";
import { roles } from "@/server/auth/permissions";

const argsSchema = z.object({
  email: z.email().transform((value) => value.toLowerCase()),
  role: z.enum(roles),
});

export type RoleArgs = z.infer<typeof argsSchema>;

const USAGE = `Usage: npm run user:set-role -- <email> <${roles.join("|")}>`;

export function parseRoleArgs(args: readonly string[]): RoleArgs {
  if (args.length !== 2) {
    throw new Error(USAGE);
  }

  const result = argsSchema.safeParse({ email: args[0], role: args[1] });
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid arguments:\n${issues}\n${USAGE}`);
  }

  return result.data;
}
