import { pool } from "../src/server/db";

async function main(): Promise<void> {
  const result = await pool.query<{ now: string }>("select now() as now");
  console.log("Database reachable. Server time:", result.rows[0]?.now);
  await pool.end();
}

main().catch((error: unknown) => {
  console.error("Database check failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
