import { Link } from "react-router-dom";

interface LinkTileProps {
  title: string;
  line: string;
  /** In-app page. */
  to?: string;
  /** Same-page anchor or outside address. */
  href?: string;
}

/** Slate tile: display title and one muted line. */
const LinkTile = ({ title, line, to, href }: LinkTileProps) => {
  const inner = (
    <>
      <span className="v1-display v1-d4">{title}</span>
      <span className="v1-small">{line}</span>
    </>
  );
  return to ? (
    <Link to={to} className="v1-link-tile">{inner}</Link>
  ) : (
    <a href={href} className="v1-link-tile">{inner}</a>
  );
};

export default LinkTile;
