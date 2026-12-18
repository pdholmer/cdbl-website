import { Link } from "react-router-dom";

interface ArrowRowProps {
  title: string;
  line: string;
  /** In-app page. */
  to?: string;
  /** Outside address; opens in a new tab. */
  href?: string;
}

/** A slate row that is one link: card title and one muted line, arrow on the right. */
const ArrowRow = ({ title, line, to, href }: ArrowRowProps) => {
  const inner = (
    <>
      <span className="min-w-0">
        <span className="v1-display v1-d4 block">{title}</span>
        <span className="v1-small">{line}</span>
      </span>
      <span className="v1-arrow" aria-hidden="true">→</span>
    </>
  );
  return to ? (
    <Link to={to} className="v1-arrow-row">{inner}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className="v1-arrow-row">
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
};

export default ArrowRow;
