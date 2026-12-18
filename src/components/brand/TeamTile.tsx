interface TeamTileProps {
  name: string;
  /** The team's own MLB color, as any CSS color. The tile is a full fill of it. */
  color: string;
}

/** In-House team tile: the one place colors other than royal, navy and red appear. */
const TeamTile = ({ name, color }: TeamTileProps) => (
  <div className="v1-team-tile" style={{ ["--team" as string]: color }}>
    <span className="v1-display v1-d4">{name}</span>
  </div>
);

export default TeamTile;
