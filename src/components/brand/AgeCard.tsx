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

/** White card with a royal or navy band: age range, then division name, then play type (left) and fee (right). */
const AgeCard = ({ ages, name, type, fee, href }: AgeCardProps) => {
  const inner = (
    <>
      <span className="v1-age-band">
        <span className="v1-display v1-d3">{ageRange(ages)}</span>
      </span>
      <span className="v1-age-body">
        <span className="v1-display v1-d4 block">{name}</span>
        <span className="v1-age-row">
          <span className="v1-small v1-age-type">{type}</span>
          <span className="v1-display v1-d4 v1-age-fee">{fee}</span>
        </span>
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

/** Phone: 2 columns. Tablet and up: 3 columns, so six divisions sit 3 by 2. */
export const AgeCardGrid = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`v1-age-grid ${className}`} data-testid="age-cards">
    {children}
  </div>
);

export default AgeCard;
