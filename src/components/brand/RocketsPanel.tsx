import type { ReactNode } from "react";
import rocketWhite from "@/assets/rocket-white.png.asset.json";

interface RocketsPanelProps {
  heading: string;
  label?: string;
  children: ReactNode;
  className?: string;
}

/** Rockets Travel only: royal field with ONE rocket, as a large low-opacity watermark. */
const RocketsPanel = ({ heading, label, children, className = "" }: RocketsPanelProps) => (
  <div className={`v1-rockets ${className}`} data-testid="rockets-panel">
    <img src={rocketWhite.url} alt="" className="v1-rockets-mark" loading="lazy" decoding="async" />
    <div className="v1-rockets-text">
      {label && <p className="v1-label mb-2">{label}</p>}
      <h2 className="v1-display v1-d2-panel">{heading}</h2>
      {children}
    </div>
  </div>
);

export default RocketsPanel;
