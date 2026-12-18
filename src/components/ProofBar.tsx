import { visibleProofStats } from "@/config/season2027";

const ProofBar = () => {
  const stats = visibleProofStats();
  if (!stats.length) return null;
  return (
    <div className="daylight-proof-bar" data-testid="proof-bar">
      <div className="container flex flex-wrap gap-8">
        {stats.map(([key, value]) => <p key={key} className="label-caps text-foreground">{value}</p>)}
      </div>
    </div>
  );
};
export default ProofBar;
