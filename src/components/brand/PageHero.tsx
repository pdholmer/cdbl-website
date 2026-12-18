import type { ReactNode } from "react";
import type { BrandPhoto } from "./photos";

interface PageHeroProps {
  heading: string;
  /** With a photo the text sits on a dark gradient; without one the top is plain ink. */
  photo?: BrandPhoto;
  label?: string;
  children?: ReactNode;
}

/** Page top: label, page title at section-heading size (the 108/220 hero size is for Home only), one line, optional buttons. */
const PageHero = ({ heading, photo, label, children }: PageHeroProps) => (
  <section className={photo ? "v1-photo v1-photo-hero" : "v1-page-top"} data-testid="page-hero">
    {photo && <img src={photo.src} srcSet={photo.srcSet} sizes="100vw" alt="" fetchPriority="high" decoding="async" />}
    <div className={`v1-wrap ${photo ? "pb-6 pt-24 lg:pb-12" : ""}`}>
      {label && <p className="v1-label mb-3">{label}</p>}
      <h1 className="v1-display v1-d3 max-w-[14em] text-balance">{heading}</h1>
      {children}
    </div>
  </section>
);

export default PageHero;
