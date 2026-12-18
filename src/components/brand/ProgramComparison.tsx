import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  inHouseAgeSpanShort,
  inHouseDivisionSpan,
  inHouseFeeRange,
  inHouseSeasonShort,
  inHouseWeeklySummary,
  travelAgeGroupsLine,
  travelTryoutDates,
} from "@/config/season2027";

/** In-House vs Travel, one row per fact. There is no Travel fee in the season config, so that cell links to the Travel page. */
const ROWS: [string, ReactNode, ReactNode][] = [
  ["Age Groups", `Ages ${inHouseAgeSpanShort} (${inHouseDivisionSpan})`, travelAgeGroupsLine],
  [
    "Registration Fee",
    <>
      {inHouseFeeRange} per season. <Link to="/registration" className="underline underline-offset-4">Registration</Link>
    </>,
    <Link to="/travel" className="underline underline-offset-4">See the Travel page</Link>,
  ],
  ["Time Commitment", inHouseWeeklySummary, "Practices set by each team, plus games and 5-8 weekend tournaments"],
  ["Season Length", inHouseSeasonShort, "Winter training from January, games April through July"],
  ["Travel Required", "Local fields only", "Regional tournaments (weekend trips)"],
  ["Tryouts", "No tryouts - all players accepted", `Tryouts required (${travelTryoutDates})`],
  ["Competition Level", "Recreational, balanced teams", "Competitive"],
  ["Best For", "Learning fundamentals, having fun, all skill levels", "Experienced players seeking advanced competition"],
];

/** Phones: one tile per fact. Wider screens: a table. Sits on ink. */
const ProgramComparison = ({ className = "" }: { className?: string }) => (
  <div className={className}>
    <div className="grid gap-2.5 md:hidden" data-testid="comparison-cards">
      {ROWS.map(([feature, inHouse, travel]) => (
        <div key={feature} className="v1-tile">
          <h3 className="v1-display v1-d4 text-white">{feature}</h3>
          <dl className="mt-3 grid grid-cols-2 gap-4">
            <div>
              <dt className="v1-label text-white">In-House League</dt>
              <dd className="mt-1">{inHouse}</dd>
            </div>
            <div>
              <dt className="v1-label text-white">Travel Baseball</dt>
              <dd className="mt-1">{travel}</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>

    <div className="v1-tile hidden !p-0 md:block">
      <table className="w-full text-left" data-testid="comparison-table">
        <thead>
          <tr>
            <th className="v1-label p-4 text-muted-foreground">Feature</th>
            <th className="v1-label p-4">In-House League</th>
            <th className="v1-label p-4">Travel Baseball</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([feature, inHouse, travel]) => (
            <tr key={feature} className="border-t border-border align-top">
              <th scope="row" className="p-4 font-semibold">{feature}</th>
              <td className="p-4 text-muted-foreground">{inHouse}</td>
              <td className="p-4 text-muted-foreground">{travel}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default ProgramComparison;
