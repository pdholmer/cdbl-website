import { ageRange } from "./AgeCard";

interface DivisionRowProps {
  ages: string;
  name: string;
  type?: string;
  /** Left out on pages that do not list fees. */
  fee?: string;
  href?: string;
}

/** The age card as a horizontal row, for lists and tables. */
const DivisionRow = ({ ages, name, type, fee, href }: DivisionRowProps) => {
  const inner = (
    <>
      <span className="v1-division-age">
        <span className="v1-display v1-d4">{ageRange(ages)}</span>
      </span>
      <span className="v1-division-body">
        <span className="min-w-0">
          <span className="v1-display v1-d4 block">{name}</span>
          {type && <span className="v1-small v1-age-type block">{type}</span>}
        </span>
        {fee && <span className="v1-display v1-d4 v1-age-fee">{fee}</span>}
      </span>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="v1-division-row" aria-label={`${name}, ages ${ages}${fee ? `, ${fee}` : ""}. Register on SportsConnect (opens in a new tab)`}>
      {inner}
    </a>
  ) : (
    <div className="v1-division-row">{inner}</div>
  );
};

export default DivisionRow;
