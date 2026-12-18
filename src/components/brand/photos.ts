import ball1200 from "@/assets/photo-ball-macro-1200.webp.asset.json";
import ball2400 from "@/assets/photo-ball-macro-2400.webp.asset.json";
import chalk1200 from "@/assets/photo-chalk-line-1200.webp.asset.json";
import chalk2400 from "@/assets/photo-chalk-line-2400.webp.asset.json";
import park1200 from "@/assets/photo-park-1200.webp.asset.json";
import park2400 from "@/assets/photo-park-2400.webp.asset.json";
import mound1200 from "@/assets/photo-mound-1200.webp.asset.json";
import mound2400 from "@/assets/photo-mound-2400.webp.asset.json";

export interface BrandPhoto {
  src: string;
  srcSet: string;
}
const photo = (small: { url: string }, large: { url: string }): BrandPhoto => ({
  src: small.url,
  srcSet: `${small.url} 1200w, ${large.url} 2400w`,
});

/** The four approved photographs (real stock, no people). Which page uses which is fixed by the design language. */
export const PHOTOS = {
  /** Home hero */
  ball: photo(ball1200, ball2400),
  /** Section headers such as "On deck" */
  chalkLine: photo(chalk1200, chalk2400),
  /** New to CDBL, In-House hero */
  park: photo(park1200, park2400),
  /** Registration hero */
  mound: photo(mound1200, mound2400),
};
