import { SPORTSCONNECT_STEPS, registrationClosesLine } from "@/config/season2027";

/**
 * What happens after the jump to SportsConnect: three steps, then the closing date.
 * Shown once, on the Registration page only. `row` lays the steps side by side from tablets up.
 */
const SportsConnectSteps = ({ layout = "row", className = "" }: { layout?: "row" | "stack"; className?: string }) => (
  <div className={className} data-testid="sportsconnect-steps">
    <ol className="v1-steps" data-layout={layout}>
      {SPORTSCONNECT_STEPS.map((step, i) => (
        <li key={step} className="v1-step">
          <span className="v1-step-n"><span className="v1-display v1-d4">{i + 1}</span></span>
          <span className="v1-step-text">{step}</span>
        </li>
      ))}
    </ol>
    <p className="mt-3 text-[0.9375rem] font-semibold leading-snug">{registrationClosesLine}</p>
  </div>
);

export default SportsConnectSteps;
