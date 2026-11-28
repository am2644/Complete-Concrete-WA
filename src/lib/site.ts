export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetUrl(path: string) {
  if (!path || !path.startsWith("/")) return path;
  if (BASE_PATH && path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

export const PHONE_DISPLAY = "+61 404 229 729";
export const PHONE_HREF = "tel:+61404229729";
export const EMAIL_DISPLAY = "completeconcretewa@hotmail.com";
export const EMAIL_MAILTO = "mailto:completeconcretewa@hotmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/complete_concrete_wa/";
export const INSTAGRAM_HANDLE = "@complete_concrete_wa";
export const ADDRESS = "10 Sistene St, Baldivis WA 6171";
export const SERVICE_AREA = "Baldivis & Perth's south metro";
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Complete+Concrete+WA+Baldivis+WA";
export const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Complete+Concrete+WA,+10+Sistene+St,+Baldivis+WA+6171&z=13&hl=en&output=embed";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Our Work" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const SERVICE_OPTIONS = [
  { value: "driveways", label: "Exposed aggregate driveway" },
  { value: "standard", label: "Standard concrete driveway or crossover" },
  { value: "alfresco", label: "Alfresco, patio or outdoor area" },
  { value: "pool", label: "Pool surround" },
  { value: "paths", label: "Paths, walkways or stepping stones" },
  { value: "slabs", label: "Shed slab or garage pad" },
  { value: "paving", label: "Limestone or paving" },
  { value: "other", label: "Multiple projects / not sure" },
] as const;

export const SERVICE_LABELS: Record<string, string> = Object.fromEntries(
  SERVICE_OPTIONS.map((option) => [option.value, option.label]),
);

export const PORTFOLIO_CATEGORIES = ["driveways", "aggregate", "outdoor"] as const;

export const PORTFOLIO_CATEGORY_LABELS: Record<string, string> = {
  driveways: "Driveways & Crossovers",
  aggregate: "Exposed & Honed Aggregate",
  outdoor: "Alfresco, Patios & Pools",
};

export const PROJECT_ASPECTS: Record<string, string> = {
  "/assets/work/driveway-brick-home-aggregate.jpg": "aspect-[16/9]",
  "/assets/work/side-path-exposed-aggregate.jpg": "aspect-[4/5]",
  "/assets/work/pool-surround-honed-aggregate.jpg": "aspect-[4/5]",
  "/assets/work/alfresco-honed-aggregate.jpg": "aspect-[4/5]",
  "/assets/work/porch-exposed-aggregate.jpg": "aspect-[4/5]",
  "/assets/work/narrow-path-aggregate.jpg": "aspect-[4/5]",
  "/assets/work/walkway-cream-aggregate.jpg": "aspect-[4/5]",
  "/assets/work/shed-slab.jpg": "aspect-[4/5]",
  "/assets/work/alfresco-limestone-paving.jpg": "aspect-[4/5]",
};
