export function Forbidden({ message }: { message: string }) {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">403</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">
        You do not have access to this page
      </h1>
      <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">{message}</p>
    </main>
  );
}
