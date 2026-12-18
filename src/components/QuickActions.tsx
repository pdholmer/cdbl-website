import { Link } from "react-router-dom";

const actions = [
  { label: "Teams", href: "/in-house/teams" },
  { label: "Schedule", href: "/schedule" },
  { label: "Fields", href: "/fields" },
  { label: "Contact", href: "/contact" },
];

const QuickActions = () => {
  return (
    <section className="py-3 bg-background border-b border-border">
      <div className="container">
        <nav
          aria-label="Quick links"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:gap-x-10 text-sm"
        >
          {actions.map((action, idx) => {
            return (
              <div key={action.label} className="flex items-center gap-x-6 md:gap-x-10">
                <Link
                  to={action.href}
                  className="inline-flex min-h-11 items-center font-heading font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>{action.label}</span>
                </Link>
                {idx < actions.length - 1 && (
                  <span aria-hidden="true" className="hidden sm:inline-block h-3 w-px bg-border" />
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </section>
  );
};

export default QuickActions;
