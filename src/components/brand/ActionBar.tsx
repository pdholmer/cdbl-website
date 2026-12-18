import ExternalMark from "./ExternalMark";

interface ActionBarProps {
  href: string;
  title: string;
  detail: string;
  className?: string;
}

/** Full-width royal strip, one per page, right under the hero. Opens the registration site in a new tab. */
const ActionBar = ({ href, title, detail, className = "" }: ActionBarProps) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`v1-action-bar ${className}`} data-testid="action-bar">
    <div className="v1-wrap">
      <span className="v1-display v1-d4 pt-1">{title}</span>
      <span className="v1-label inline-flex items-center gap-2 text-right">{detail} <ExternalMark /></span>
    </div>
  </a>
);

export default ActionBar;
