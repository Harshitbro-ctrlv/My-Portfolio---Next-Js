import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-6">
      <div className="w-full max-w-xl">
        <p className="meta text-accent">Error / 404</p>

        <h1 className="display mt-6 text-display-xl text-fg">
          Nothing is <span className="display-italic text-accent">mapped</span> to this route.
        </h1>

        <p className="prose-lead mt-6">
          The page you asked for does not exist — or it moved while the site was being rebuilt.
          Everything else is still where it was.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6">
          <Link href="/" className="meta link-swipe text-fg">
            Back to index →
          </Link>
          <Link href="/#work" className="meta link-swipe text-muted">
            Selected work →
          </Link>
          <Link href="/#contact" className="meta link-swipe text-muted">
            Contact →
          </Link>
        </div>
      </div>
    </main>
  );
}
