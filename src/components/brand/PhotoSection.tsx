import { Link } from "react-router-dom";
import type { BrandPhoto } from "./photos";

interface PhotoSectionProps {
  photo: BrandPhoto;
  heading: string;
  label?: string;
  /** Makes the whole panel a link. */
  to?: string;
  headingLevel?: "h1" | "h2";
  headingSize?: "v1-d2" | "v1-d3";
  /** How wide the photo is drawn, for choosing the file size. */
  sizes?: string;
  /** Load at once (page tops only). */
  priority?: boolean;
  className?: string;
}

/** A photo with a dark gradient and a heading. Text always sits on the gradient. */
const PhotoSection = ({ photo, heading, label, to, headingLevel: Heading = "h2", headingSize = "v1-d2", sizes = "(min-width: 1024px) 600px, 100vw", priority, className = "" }: PhotoSectionProps) => {
  const inner = (
    <>
      <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} alt="" loading={priority ? "eager" : "lazy"} decoding="async" />
      <div className="v1-photo-text">
        {label && <p className="v1-label mb-2">{label}</p>}
        <Heading className={`v1-display ${headingSize}`}>{heading}</Heading>
      </div>
    </>
  );
  return to ? (
    <Link to={to} className={`v1-photo ${className}`}>{inner}</Link>
  ) : (
    <div className={`v1-photo ${className}`}>{inner}</div>
  );
};

export default PhotoSection;
