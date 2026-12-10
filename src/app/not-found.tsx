import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 text-center text-ink">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-mono text-muted">
        <Terminal className="h-3.5 w-3.5" />
        ERR_404_NOT_FOUND
      </div>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        The route or case study you requested doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-on-cta transition hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>
    </main>
  );
}