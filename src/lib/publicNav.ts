// The public site map, in one place: the top bar (desktop) and the full-screen menu both read it.
// `slug` is the page_visibility key; a hidden page drops out of both.
// Public pages only: nothing here may point at the sign-in screens or the signed-in app.
export interface NavChild {
  label: string;
  to: string;
  slug: string;
}
export interface NavItem {
  label: string;
  to: string;
  slug: string;
  children?: NavChild[];
  /** Shown as a plain link in the desktop top bar. */
  bar?: boolean;
}

export const PUBLIC_NAV: NavItem[] = [
  {
    label: "In-House",
    to: "/in-house",
    slug: "in-house",
    bar: true,
    children: [
      { label: "Overview", to: "/in-house", slug: "in-house" },
      { label: "Teams & Divisions", to: "/in-house/teams", slug: "in-house-teams" },
      { label: "Registration", to: "/registration", slug: "registration" },
      { label: "Schedule", to: "/in-house/schedule", slug: "in-house-schedule" },
      { label: "Rules & FAQ", to: "/in-house/rules", slug: "in-house-rules" },
    ],
  },
  {
    label: "Travel",
    to: "/travel",
    slug: "travel",
    bar: true,
    children: [
      { label: "Overview", to: "/travel", slug: "travel" },
      { label: "Tryouts & Registration", to: "/travel/registration", slug: "travel-registration" },
      { label: "Travel FAQ", to: "/travel/faq", slug: "travel-faq" },
    ],
  },
  { label: "Schedule", to: "/schedule", slug: "schedule", bar: true },
  {
    label: "About",
    to: "/about",
    slug: "about",
    bar: true,
    children: [
      { label: "New to CDBL?", to: "/new-to-cdbl", slug: "new-to-cdbl" },
      { label: "About Us", to: "/about", slug: "about" },
      { label: "Board & Leadership", to: "/board", slug: "board" },
      { label: "Fields", to: "/fields", slug: "fields" },
      { label: "Rules & Policies", to: "/rules", slug: "rules" },
    ],
  },
  {
    label: "Get Involved",
    to: "/volunteer",
    slug: "volunteer",
    children: [
      { label: "Volunteer", to: "/volunteer", slug: "volunteer" },
      { label: "Donate", to: "/donate", slug: "donate" },
      { label: "Sponsors", to: "/sponsors", slug: "sponsors" },
      { label: "Shop Spirit Wear", to: "/shop", slug: "shop" },
      { label: "Contact", to: "/contact", slug: "contact" },
    ],
  },
];

/** Addresses of the sign-in screens and the signed-in app. Public pages never link to these. */
export const BACK_END_PREFIXES = ["/login", "/account", "/household", "/coach", "/training", "/admin", "/two-step", "/reset-password"];
export const isBackEndPath = (path: string) => BACK_END_PREFIXES.some((p) => path === p || path.startsWith(p + "/"));

/** Drops hidden pages; a group whose own page is hidden points at its first visible child. */
export const visibleNav = (hidden: Set<string>, items: NavItem[] = PUBLIC_NAV): NavItem[] =>
  items.flatMap((item) => {
    const children = item.children?.filter((c) => !hidden.has(c.slug));
    if (item.children) {
      if (!children?.length) return [];
      return [{ ...item, to: hidden.has(item.slug) ? children[0].to : item.to, children }];
    }
    return hidden.has(item.slug) ? [] : [item];
  });
