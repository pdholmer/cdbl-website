import { HOME_KEY_DATES } from "@/config/season2027";

/** Key dates laid out like an inning-by-inning scoreboard. Three columns on phones, one row from tablets up. */
const KeyDatesScoreboard = ({ className = "" }: { className?: string }) => (
  <div className={`scoreboard ${className}`}>
    <dl className="scoreboard-grid" data-testid="home-key-dates">
      {HOME_KEY_DATES.map((item) => (
        <div key={item.label} className="scoreboard-cell">
          <dt className="scoreboard-label">{item.label}</dt>
          <dd className="scoreboard-value">{item.date}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default KeyDatesScoreboard;
