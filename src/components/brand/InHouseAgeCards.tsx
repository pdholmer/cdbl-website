import AgeCard, { AgeCardGrid } from "./AgeCard";
import { IN_HOUSE_FEES_2027, divisionRegistrationUrl, feeLabel, feesNote, noFeeDivisionsNote } from "@/config/season2027";

/**
 * Every In-House division with a confirmed fee as an age card, each linking to its own
 * SportsConnect program (or the parent portal until that link is supplied). Divisions
 * without a fee are named in the note underneath.
 */
const InHouseAgeCards = ({ className = "" }: { className?: string }) => {
  const priced = IN_HOUSE_FEES_2027.filter((d) => d.fee != null);
  return (
    <div className={className}>
      <AgeCardGrid columns={priced.length}>
        {priced.map((d) => (
          <AgeCard key={d.key} ages={d.ages} name={d.name} type={d.format} fee={feeLabel(d.fee)} href={divisionRegistrationUrl(d.key)} />
        ))}
      </AgeCardGrid>
      <p className="v1-small mt-4 text-muted-foreground">
        {noFeeDivisionsNote} {feesNote}
      </p>
    </div>
  );
};

export default InHouseAgeCards;
