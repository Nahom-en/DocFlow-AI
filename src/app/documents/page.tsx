import { Forbidden } from "@/components/forbidden";
import { requirePermission } from "@/server/auth/session";

export default async function DocumentsPage() {
  const { allowed } = await requirePermission("document:upload");
  if (!allowed) {
    return <Forbidden message="Uploading documents needs the uploader or admin role." />;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Documents</h1>
      <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
        Uploading arrives in the next step.
      </p>
    </main>
  );
}
