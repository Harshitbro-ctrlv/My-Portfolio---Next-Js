/**
 * The site's route map — one source of truth for the header, the mobile index,
 * the command palette, the footer and the sitemap.
 *
 * These are real routes under `app/`, not in-page anchors: every entry resolves
 * to its own URL, renders on a direct request and survives a refresh.
 */

export interface NavRoute {
  /** Two-digit index, kept from the editorial nav treatment. */
  index: string;
  label: string;
  href: string;
  /** Used as the palette sublabel and the page lede. */
  description: string;
}

export const navRoutes: NavRoute[] = [
  {
    index: "01",
    label: "About",
    href: "/about",
    description: "Who I am and what I'm working through",
  },
  {
    index: "02",
    label: "Projects",
    href: "/projects",
    description: "Case studies and every repository worth a link",
  },
  {
    index: "03",
    label: "Skills",
    href: "/skills",
    description: "The stack I build with, and what I reach for",
  },
  {
    index: "04",
    label: "Experience",
    href: "/experience",
    description: "Work and education, 2023 onward",
  },
  {
    index: "05",
    label: "LeetCode",
    href: "/leetcode",
    description: "Problem-solving practice, live from LeetCode",
  },
  {
    index: "06",
    label: "Certificates",
    href: "/certificates",
    description: "Certifications and the topics they cover",
  },
  {
    index: "07",
    label: "Contact",
    href: "/contact",
    description: "Email, links and a message form",
  },
];

/** Home is a route too — it just isn't numbered alongside the others. */
export const HOME_ROUTE = "/";

/**
 * True when `href` is the route currently being viewed.
 *
 * `/projects` also owns the case-study children (`/projects/pulse-music-app`),
 * so the header keeps Projects lit while a case study is open.
 */
export function isRouteActive(pathname: string, href: string): boolean {
  if (href === HOME_ROUTE) return pathname === HOME_ROUTE;
  return pathname === href || pathname.startsWith(`${href}/`);
}
