import type { ReactNode } from "react";

/** "4-6" reads as "4–6" in display type. */
export const ageRange = (ages: string) => ages.replace("-", "–");

interface AgeCardProps {
  ages: string;
  name: string;
  type?: string;
  fee: string;
  href?: string;
}

/** White card with a royal or navy band: age range, then division name, play type and fee. */
const AgeCard = ({ ages, name, type, fee, href }: AgeCardProps) => {
  const inner = (
    <>
      <span className="v1-age-band">
        <span className="v1-display v1-d3">{ageRange(ages)}</span>
      </span>
      <span className="v1-age-body">
        <span className="min-w-0">
          <span className="v1-display v1-d4 block">{name}</span>
          {type && <span className="v1-small v1-age-type block">{type}</span>}
        </span>
        <span className="v1-display v1-d4 v1-age-fee">{fee}</span>
      </span>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="v1-age-card" data-testid="age-card" aria-label={`${name}, ages ${ages}, ${fee}. Register on SportsConnect (opens in a new tab)`}>
      {inner}
    </a>
  ) : (
    <div className="v1-age-card" data-testid="age-card">{inner}</div>
  );
};

/** Phone: 2 columns, a last odd card spans both. Tablet and up: all cards in one row. */
export const AgeCardGrid = ({ children, columns, className = "" }: { children: ReactNode; columns: number; className?: string }) => (
  <div className={`v1-age-grid ${className}`} style={{ ["--v1-cols" as string]: columns }}>
    {children}
  </div>
);

export default AgeCard;
