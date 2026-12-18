import { Link } from "react-router-dom";
import { FOUNDED_YEAR, SPORTSCONNECT_PORTAL_URL } from "@/config/season2027";
import cdblSeal from "@/assets/cdbl-seal.png";

const links = [
  { label: "New to CDBL?", to: "/new-to-cdbl" },
  { label: "About CDBL", to: "/about" },
  { label: "Registration", to: "/registration" },
  { label: "Teams", to: "/in-house/teams" },
  { label: "Schedule", to: "/schedule" },
  { label: "Fields", to: "/fields" },
  { label: "Rules & Policies", to: "/rules" },
  { label: "Shop", to: "/shop" },
  { label: "Board", to: "/board" },
  { label: "Volunteer", to: "/volunteer" },
  { label: "Donate", to: "/donate" },
  { label: "Sponsors", to: "/sponsors" },
  { label: "Contact", to: "/contact" },
];

/**
 * Public footer on ink. The bottom padding clears the floating help bubble
 * (48px at 16px from the edge on phones, 56px at 24px from 768px) plus 16px.
 */
const Footer = () => {
  return (
    <footer id="contact" className="on-ink border-t border-border pb-20 pt-8 md:pb-24 md:pt-10">
      <div className="v1-wrap">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex items-start gap-4">
            <img src={cdblSeal} alt="CDBL seal" width={60} height={60} loading="lazy" decoding="async" className="h-[60px] w-[60px] shrink-0" />
            <div className="min-w-0 text-[0.9375rem] leading-relaxed text-muted-foreground">
              <p className="font-semibold text-foreground">Central District Baseball League</p>
              <p>Burlington & Plato Center, IL · Since {FOUNDED_YEAR}</p>
              <a href="mailto:Communications@cdbaseball.org" className="flex min-h-9 items-center break-all hover:text-foreground">Communications@cdbaseball.org</a>
              <a href="tel:8475313237" className="flex min-h-9 items-center hover:text-foreground">847-531-3237</a>
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8">
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="flex min-h-11 items-center text-[0.9375rem] text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-[0.8125rem] text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Central District Baseball League. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6">
            <a href={SPORTSCONNECT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center hover:text-foreground">
              Sports Connect Portal
            </a>
            <a href="https://strawberrycreekcreations.com/collections/cdbl_spiritwear" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center hover:text-foreground">
              Spirit Wear Store
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
