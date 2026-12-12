import { Forbidden } from "@/components/forbidden";
import { requirePermission } from "@/server/auth/session";

export default async function ReviewPage() {
  const { allowed } = await requirePermission("document:review");
  if (!allowed) {
    return <Forbidden message="Reviewing documents needs the reviewer or admin role." />;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Review queue</h1>
      <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
        Documents that need a person to check them will appear here.
      </p>
    </main>
  );
}
