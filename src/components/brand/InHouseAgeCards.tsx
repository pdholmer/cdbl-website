import AgeCard, { AgeCardGrid } from "./AgeCard";
import DivisionRow from "./DivisionRow";
import { IN_HOUSE_FEES_2027, feeLabel, feesNote, inHouseRegistrationUrl, noFeeDivisionsNote } from "@/config/season2027";

const priced = () => IN_HOUSE_FEES_2027.filter((d) => d.fee != null);
const Note = () => (
  <p className="v1-small mt-4 text-muted-foreground">
    {noFeeDivisionsNote} {feesNote}
  </p>
);

/**
 * Every In-House division as an age card. SportsConnect has one program for all of them
 * and places each player by birth date, so every card opens the parent portal.
 */
const InHouseAgeCards = ({ className = "" }: { className?: string }) => (
  <div className={className}>
    <AgeCardGrid columns={priced().length}>
      {priced().map((d) => (
        <AgeCard key={d.key} ages={d.ages} name={d.name} type={d.format} fee={feeLabel(d.fee)} href={inHouseRegistrationUrl} />
      ))}
    </AgeCardGrid>
    <Note />
  </div>
);

/** The same divisions as rows: one column on phones, two from tablets. */
export const InHouseDivisionRows = ({ className = "" }: { className?: string }) => (
  <div className={className}>
    <div className="v1-division-list" data-testid="division-rows">
      {priced().map((d) => (
        <DivisionRow key={d.key} ages={d.ages} name={d.name} type={d.format} fee={feeLabel(d.fee)} href={inHouseRegistrationUrl} />
      ))}
    </div>
    <Note />
  </div>
);

export default InHouseAgeCards;
