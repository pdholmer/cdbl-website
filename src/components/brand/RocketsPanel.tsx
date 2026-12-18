import type { ReactNode } from "react";
import rocketWhite from "@/assets/rocket-white.png.asset.json";

interface RocketsPanelProps {
  heading: string;
  /** h1 for the Travel page top, h3 for a card. */
  headingLevel?: "h1" | "h2" | "h3";
  headingSize?: "v1-d3" | "v1-d4";
  label?: string;
  /** Page top: the text lines up with the page container instead of sitting in a card. */
  page?: boolean;
  children: ReactNode;
  className?: string;
}

/** Rockets Travel only: royal field with ONE rocket, as a large low-opacity watermark. */
const RocketsPanel = ({ heading, headingLevel: Heading = "h2", headingSize = "v1-d3", label, page, children, className = "" }: RocketsPanelProps) => (
  <div className={`v1-rockets ${className}`} data-testid="rockets-panel">
    <img src={rocketWhite.url} alt="" className="v1-rockets-mark" loading="lazy" decoding="async" />
    <div className={page ? "v1-wrap py-10 lg:py-16" : "v1-rockets-text"}>
      {label && <p className="v1-label mb-2">{label}</p>}
      <Heading className={`v1-display ${headingSize}`}>{heading}</Heading>
      {children}
    </div>
  </div>
);

export default RocketsPanel;
