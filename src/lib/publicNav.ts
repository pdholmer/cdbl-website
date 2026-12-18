// The public site map, in one place: the top bar (desktop) and the full-screen menu both read it.
// `slug` is the page_visibility key; a hidden page drops out of both.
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
  /** Shown as its own row in the menu only (the desktop bar reaches it through a dropdown). */
  menuOnly?: boolean;
}

export const PUBLIC_NAV: NavItem[] = [
  { label: "New to CDBL?", to: "/new-to-cdbl", slug: "new-to-cdbl", menuOnly: true },
  {
    label: "In-House Program",
    to: "/in-house",
    slug: "in-house",
    children: [
      { label: "Overview", to: "/in-house", slug: "in-house" },
      { label: "Teams & Divisions", to: "/in-house/teams", slug: "in-house-teams" },
      { label: "Registration", to: "/registration", slug: "registration" },
      { label: "Schedule", to: "/in-house/schedule", slug: "in-house-schedule" },
      { label: "Rules & FAQ", to: "/in-house/rules", slug: "in-house-rules" },
    ],
  },
  {
    label: "Travel Program",
    to: "/travel",
    slug: "travel",
    children: [
      { label: "Overview", to: "/travel", slug: "travel" },
      { label: "Tryouts & Registration", to: "/travel/registration", slug: "travel-registration" },
      { label: "Schedule", to: "/schedule", slug: "schedule" },
      { label: "Travel FAQ", to: "/travel/faq", slug: "travel-faq" },
    ],
  },
  { label: "Schedule", to: "/schedule", slug: "schedule" },
  { label: "Fields", to: "/fields", slug: "fields" },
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
  {
    label: "About CDBL",
    to: "/about",
    slug: "about",
    children: [
      { label: "New to CDBL?", to: "/new-to-cdbl", slug: "new-to-cdbl" },
      { label: "About Us", to: "/about", slug: "about" },
      { label: "Board & Leadership", to: "/board", slug: "board" },
      { label: "Fields & Facilities", to: "/fields", slug: "fields" },
      { label: "Rules & Policies", to: "/rules", slug: "rules" },
    ],
  },
  { label: "Shop", to: "/shop", slug: "shop", menuOnly: true },
  { label: "Donate", to: "/donate", slug: "donate", menuOnly: true },
];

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
