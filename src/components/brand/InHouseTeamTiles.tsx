import TeamTile from "./TeamTile";
import { teamsPendingMessage } from "@/config/season2027";

/**
 * The MLB clubs the site already names as In-House team examples, each in its own club color.
 * 2027 teams are not set until the draft, so the last tile says so instead of listing more.
 */
export const EXAMPLE_TEAMS: { name: string; color: string }[] = [
  { name: "Cardinals", color: "#C41E3A" },
  { name: "Cubs", color: "#0E3386" },
  { name: "Dodgers", color: "#005A9C" },
  { name: "Yankees", color: "#0C2340" },
  { name: "Red Sox", color: "#BD3039" },
];

const InHouseTeamTiles = ({ className = "" }: { className?: string }) => (
  <div className={`grid grid-cols-2 gap-2.5 md:grid-cols-3 ${className}`} data-testid="team-tiles">
    {EXAMPLE_TEAMS.map((team) => (
      <TeamTile key={team.name} name={team.name} color={team.color} />
    ))}
    <div className="v1-tile flex min-h-[56px] items-center !p-3.5">
      <span className="v1-label !text-[0.8125rem]">{teamsPendingMessage}</span>
    </div>
  </div>
);

export default InHouseTeamTiles;
