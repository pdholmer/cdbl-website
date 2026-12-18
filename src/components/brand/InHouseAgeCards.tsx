import AgeCard, { AgeCardGrid } from "./AgeCard";
import DivisionRow from "./DivisionRow";
import { IN_HOUSE_FEES_2027, feeLabel, feesNote, inHouseRegistrationUrl, noFeeDivisionsNote } from "@/config/season2027";

/**
 * Every In-House division as an age card (Home). SportsConnect has one program for all of them
 * and places each player by birth date, so every card opens the parent portal.
 */
const InHouseAgeCards = ({ className = "" }: { className?: string }) => (
  <AgeCardGrid className={className}>
    {IN_HOUSE_FEES_2027.map((d) => (
      <AgeCard key={d.key} ages={d.ages} name={d.name} type={d.format} fee={feeLabel(d.fee)} href={inHouseRegistrationUrl} />
    ))}
  </AgeCardGrid>
);

/**
 * The same divisions as rows: one column on phones, two from tablets.
 * `fees` is for the Registration page, the one place that lists them; there each row opens SportsConnect.
 */
export const InHouseDivisionRows = ({ fees = false, className = "" }: { fees?: boolean; className?: string }) => (
  <div className={className}>
    <div className="v1-division-list" data-testid="division-rows">
      {IN_HOUSE_FEES_2027.map((d) => (
        <DivisionRow key={d.key} ages={d.ages} name={d.name} type={d.format} fee={fees ? feeLabel(d.fee) : undefined} href={fees ? inHouseRegistrationUrl : undefined} />
      ))}
    </div>
    {fees && (
      <p className="v1-small mt-4 text-muted-foreground">
        {noFeeDivisionsNote} {feesNote}
      </p>
    )}
  </div>
);

export default InHouseAgeCards;
