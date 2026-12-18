import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import cdblLogo from "@/assets/cdbl-footer-logo.png";
import cdblSeal from "@/assets/cdbl-seal.png";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import UserMenu from "@/components/UserMenu";
import { useHiddenSlugs } from "@/hooks/usePageVisibility";
import { useTrainingAccess } from "@/hooks/useTraining";
import ExternalMark from "@/components/brand/ExternalMark";
import { visibleNav } from "@/lib/publicNav";
import { searchContent } from "@/data/searchData";
import { FOUNDED_YEAR, SPORTSCONNECT_PORTAL_URL } from "@/config/season2027";

/** White letters, blue stripe: the logo for ink and black. */
const Logo = ({ onClick }: { onClick?: () => void }) => (
  <Link to="/" onClick={onClick} className="-ml-1.5 flex shrink-0 items-center" aria-label="CDBL home">
    <img src={cdblLogo} alt="CDBL" width={1500} height={449} className="h-10 w-auto lg:h-12" />
  </Link>
);

const RegisterButton = ({ className = "" }: { className?: string }) => (
  <a href={SPORTSCONNECT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className={`btn-primary max-[399px]:!px-3.5 ${className}`} aria-label="Register on SportsConnect (opens in a new tab)">
    Register <ExternalMark />
  </a>
);

/**
 * Public top bar: the only navigation, always at the top. Phones and tablets get Register + Menu;
 * from 1024px the site map sits inline (Menu stays until 1280px, where Search and the account links fit too). The menu is a full-screen ink panel that also holds the site search.
 */
const Header = () => {
  const [open, setOpen] = useState(false);
  const [focusSearch, setFocusSearch] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const hidden = useHiddenSlugs();
  const { canView: canViewTraining } = useTrainingAccess();
  const { pathname } = useLocation();
  const nav = visibleNav(hidden);
  const close = () => setOpen(false);

  // Any navigation closes the menu.
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { if (!open) { setQuery(""); setFocusSearch(false); } }, [open]);

  const results = query.trim() ? searchContent(query) : null;

  return (
    <header className="on-ink v1-topbar sticky top-0 z-50 w-full">
      <div className="v1-wrap flex h-[60px] items-center gap-3 lg:h-[72px] lg:gap-6">
        <Logo />

        <nav aria-label="Main" className="ml-auto hidden items-center gap-5 lg:flex 2xl:gap-7">
          {nav.filter((item) => !item.menuOnly).map((item) =>
            item.children ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger className="v1-nav-link">{item.label}</DropdownMenuTrigger>
                <DropdownMenuContent align="start" sideOffset={4} className="on-ink z-[55] w-56 border-border bg-card text-foreground">
                  {item.children.map((child) => (
                    <DropdownMenuItem key={child.label} asChild>
                      <Link to={child.to} className="min-h-10 w-full cursor-pointer">{child.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link key={item.label} to={item.to} className="v1-nav-link">{item.label}</Link>
            ),
          )}
          {canViewTraining && <Link to="/training" className="v1-nav-link !hidden xl:!inline-flex">Training</Link>}
          <button type="button" className="v1-nav-link !hidden xl:!inline-flex" onClick={() => { setFocusSearch(true); setOpen(true); }}>Search</button>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="hidden xl:block"><UserMenu variant="desktop" /></div>
          <RegisterButton />
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button type="button" className="btn-outline xl:hidden">Menu</button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                data-testid="site-menu"
                className="on-ink fixed inset-0 z-[60] overflow-y-auto overscroll-contain focus:outline-none"
                onOpenAutoFocus={(e) => { if (focusSearch) { e.preventDefault(); searchRef.current?.focus(); } }}
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="on-ink v1-topbar sticky top-0 z-10">
                  <div className="v1-wrap flex h-[60px] items-center gap-3 lg:h-[72px]">
                    <Logo onClick={close} />
                    <div className="ml-auto flex items-center gap-2">
                      <RegisterButton />
                      <Dialog.Close asChild>
                        <button type="button" className="btn-outline">Close</button>
                      </Dialog.Close>
                    </div>
                  </div>
                </div>

                <div className="v1-wrap pb-10 pt-4">
                  <a href={SPORTSCONNECT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn-primary btn-lg w-full">
                    Register on SportsConnect <ExternalMark />
                  </a>

                  <nav aria-label="Site map" className="mt-2">
                    {nav.map((item) => {
                      const children = item.children?.filter((c) => c.label !== "Overview") ?? [];
                      return (
                        <div key={item.label} className="v1-menu-row">
                          <Link to={item.to} onClick={close} className="v1-menu-title v1-display v1-d3">{item.label}</Link>
                          {children.length > 0 && (
                            <div className="v1-menu-children">
                              {children.map((child) => (
                                <Link key={child.label} to={child.to} onClick={close}>{child.label}</Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                    {canViewTraining && (
                      <div className="v1-menu-row">
                        <Link to="/training" onClick={close} className="v1-menu-title v1-display v1-d3">Training</Link>
                      </div>
                    )}
                  </nav>

                  <div className="mt-4">
                    <UserMenu variant="mobile" onMenuAction={close} />
                  </div>

                  <div className="mt-6" role="search">
                    <label htmlFor="site-search" className="v1-label mb-2 block text-muted-foreground">Search</label>
                    <input
                      id="site-search"
                      ref={searchRef}
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search..."
                      autoComplete="off"
                      className="v1-field"
                    />
                    {results && (
                      <ul className="mt-3" aria-label="Search results" data-testid="search-results">
                        {results.pages.map((page) => (
                          <li key={`p-${page.path}`} className="border-b border-border">
                            <Link to={page.path} onClick={close} className="block py-3">
                              <span className="block font-semibold">{page.title}</span>
                              <span className="v1-small block text-muted-foreground">{page.description}</span>
                            </Link>
                          </li>
                        ))}
                        {results.faqs.map((faq) => (
                          <li key={`f-${faq.question}`} className="border-b border-border">
                            <Link to={faq.link} onClick={close} className="block py-3">
                              <span className="block font-semibold">{faq.question}</span>
                              <span className="v1-small block text-muted-foreground">{faq.answer}</span>
                            </Link>
                          </li>
                        ))}
                        {results.pages.length === 0 && results.faqs.length === 0 && (
                          <li className="py-3 text-muted-foreground">No results found</li>
                        )}
                      </ul>
                    )}
                  </div>

                  <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                    <img src={cdblSeal} alt="" width={60} height={60} className="h-[60px] w-[60px] shrink-0" loading="lazy" />
                    <p className="v1-small text-muted-foreground">
                      <span className="block">Central District Baseball League</span>
                      <span className="block">Burlington & Plato Center, IL · Since {FOUNDED_YEAR}</span>
                      <a href="mailto:Communications@cdbaseball.org" className="block break-all hover:text-foreground">Communications@cdbaseball.org</a>
                      <a href="tel:8475313237" className="block hover:text-foreground">847-531-3237</a>
                    </p>
                  </div>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
};

export default Header;
