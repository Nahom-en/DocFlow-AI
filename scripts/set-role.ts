import { eq } from "drizzle-orm";
import { parseRoleArgs } from "../src/server/auth/role-args";
import { db, pool } from "../src/server/db";
import { users } from "../src/server/db/schema";

// Operator tool: run by someone with database access. Not audited until the audit log
// exists (Phase 4). Never expose this behind a public route.
async function main(): Promise<void> {
  const { email, role } = parseRoleArgs(process.argv.slice(2));

  const updated = await db
    .update(users)
    .set({ role })
    .where(eq(users.email, email))
    .returning({ email: users.email, role: users.role });

  const row = updated[0];
  if (!row) {
    throw new Error(`No user found with email ${email}`);
  }

  console.log(`Set role of ${row.email} to ${row.role}`);
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
