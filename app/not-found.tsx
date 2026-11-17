import Link from "next/link";
import { navRoutes } from "@/lib/navigation";

export default function NotFound() {
  return (
    /* A section rather than a <main> — SiteShell already provides the page's
       single <main id="main-content"> landmark. */
    <section className="grid min-h-svh place-items-center px-6">
      <div className="w-full max-w-xl">
        <p className="meta text-accent">Error / 404</p>

        <h1 className="display mt-6 text-display-xl text-fg">
          Nothing is <span className="display-italic text-accent">mapped</span> to this route.
        </h1>

        <p className="prose-lead mt-6">
          The page you asked for does not exist — or it moved while the site was being rebuilt. Everything else is still
          where it was.
        </p>

        <nav aria-label="Site pages" className="mt-10 border-t border-line pt-6">
          <Link href="/" className="meta link-swipe text-fg">
            Back to home →
          </Link>
          <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {navRoutes.map((route) => (
              <li key={route.href}>
                <Link href={route.href} className="meta-sm link-swipe text-muted">
                  <span className="text-faint">{route.index}</span> {route.label} →
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
