import { INSTAGRAM_URL } from "./site";

export type InstagramPost = {
  href: string;
  image: string;
  alt: string;
  caption: string;
};

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    href: INSTAGRAM_URL,
    image: "/assets/instagram/exposed-aggregate-driveway.jpg",
    alt: "Fresh exposed aggregate driveway with grey stones and clean borders at a new home",
    caption:
      "Exposed aggregate with a crisp border — stone depth you can feel underfoot and a finish that hides tyre marks.",
  },
  {
    href: INSTAGRAM_URL,
    image: "/assets/instagram/pool-surround-dark-aggregate.jpg",
    alt: "Charcoal-toned aggregate concrete pool surround with a glass fence",
    caption:
      "Charcoal aggregate around the pool. Cooler underfoot, grippy when wet, and no blown paving joints.",
  },
  {
    href: INSTAGRAM_URL,
    image: "/assets/instagram/alfresco-aggregate-patio.jpg",
    alt: "Honed aggregate alfresco floor with fine black and white stones at a brick home",
    caption:
      "Honed aggregate alfresco — the aggregate look, smoothed flat for everyday indoor-outdoor living.",
  },
  {
    href: INSTAGRAM_URL,
    image: "/assets/instagram/crossover-aggregate-driveway.jpg",
    alt: "Exposed aggregate crossover driveway winding between mature trees",
    caption:
      "Working around mature trees to pour a crossover that follows the site, not the other way around.",
  },
  {
    href: INSTAGRAM_URL,
    image: "/assets/instagram/stepping-stone-path.jpg",
    alt: "Series of concrete stepping stones leading to a home entrance across a sandy yard",
    caption:
      "Stepping stones set out across the front yard — simple, solid, and finished level every step of the way.",
  },
  {
    href: INSTAGRAM_URL,
    image: "/assets/instagram/alfresco-concrete-floor.jpg",
    alt: "Cream-coloured concrete alfresco floor beside a brick home and thatched fence",
    caption:
      "A smooth cream finish that brightens an alfresco corridor and is easy to sweep, hose and live with.",
  },
];
