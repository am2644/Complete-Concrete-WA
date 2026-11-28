export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; author: string; source: string }
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  readTime: string;
  author: string;
  heroImage: string;
  heroAlt: string;
  blocks: BlogBlock[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "exposed-aggregate-driveways-perth-guide",
    title: "Exposed Aggregate Driveways: A Homeowner's Guide for Perth",
    description:
      "What exposed aggregate concrete is, how it holds up to Perth summers, and what to look for in the prep, finish and sealing of a driveway.",
    excerpt:
      "Exposed aggregate is still the most requested driveway finish in Perth's south metro. Here is what goes into one that lasts.",
    date: "2026-11-24",
    dateLabel: "November 24, 2026",
    readTime: "5 min read",
    author: "Complete Concrete WA",
    heroImage: "/assets/work/driveway-exposed-aggregate.jpg",
    heroAlt:
      "Exposed aggregate driveway in front of a new home with clean saw-cut borders and warning tape in place",
    blocks: [
      {
        type: "paragraph",
        text: "Exposed aggregate dominates driveways across Baldivis, Rockingham and the wider south metro — and for good reason. The finish brings the stone to the surface, giving a surface that is textured, hard-wearing and far more forgiving of marks than smooth concrete. Done well, it looks as good five years in as it does on the day the tape comes down.",
      },
      { type: "heading", text: "How the finish is made" },
      {
        type: "paragraph",
        text: "The aggregate is mixed through the concrete before the pour. Once the surface starts to set, the top layer of cement paste is washed away to reveal the stone underneath — the timing of that wash is what separates an even finish from a patchy one. Too early and stones wash out; too late and the face will not expose evenly.",
      },
      {
        type: "paragraph",
        text: "The stone itself sets the look: greys and browns are the classic choice, while black or mixed blends give a sharper, higher-contrast surface. A border in a different colour or finish frames the driveway and hides saw-cut joints where the slabs meet the house or the crossover.",
      },
      {
        type: "image",
        src: "/assets/work/side-path-exposed-aggregate.jpg",
        alt: "Narrow exposed aggregate side path between a brick wall and a Colorbond fence",
        caption: "The same exposed aggregate finish carried through a side path keeps the house and yard looking consistent.",
      },
      { type: "heading", text: "Why it suits the Perth climate" },
      {
        type: "paragraph",
        text: "Perth summers are hard on paving: intense sun, UV and long dry spells. Exposed aggregate handles them because the wear layer is stone, not a thin decorative coating. The texture also breaks up heat better than a polished surface and stays less slippery when the winter rain finally arrives.",
      },
      {
        type: "list",
        items: [
          "Stone-rich surface that resists tyre marks and everyday staining",
          "Grippy texture that works in wet weather",
          "Borders and joints planned into the layout, not added on",
          "Sealing recommended to keep colour rich and debris out",
        ],
      },
      {
        type: "quote",
        text: "Highly recommend Matt and his team! Perfectly laid exposed aggregate — couldn't be happier with the finish.",
        author: "Kyle Nesbitt",
        source: "Google review",
      },
      { type: "heading", text: "What matters most is underneath" },
      {
        type: "paragraph",
        text: "No finish survives bad prep. A driveway that lasts starts with the base: stripped and compacted, with levels set away from the house so water never ponds at the slab. Joints are cut or formed in the right places so that when the concrete moves — because it will — it cracks along the lines you expected instead of across the pavement.",
      },
      {
        type: "paragraph",
        text: "If you are comparing quotes for a driveway in Baldivis, ask what is happening below the concrete and where the falls run. That conversation tells you more about the finished driveway than the colour of the stone.",
      },
      {
        type: "paragraph",
        text: "Planning an exposed aggregate driveway? Call or text 0404 229 729, or request a free quote — we will walk the site, check the levels and talk through the options.",
      },
    ],
  },
  {
    slug: "standard-exposed-honed-concrete-finishes",
    title: "Standard, Exposed or Honed: Choosing the Right Concrete Finish",
    description:
      "A plain-English comparison of standard concrete, exposed aggregate and honed aggregate for Perth driveways, alfresco areas and pool surrounds.",
    excerpt:
      "Three finishes, three different jobs. Here is how standard, exposed and honed concrete compare — and where each one belongs.",
    date: "2026-11-21",
    dateLabel: "November 21, 2026",
    readTime: "4 min read",
    author: "Complete Concrete WA",
    heroImage: "/assets/work/alfresco-honed-aggregate.jpg",
    heroAlt:
      "Honed aggregate alfresco floor with fine black and white stone, finished flat and smooth",
    blocks: [
      {
        type: "paragraph",
        text: "Most concrete projects come down to a choice between three finishes. Each one changes how the surface looks, how it feels underfoot and how much maintenance it asks for. The right answer depends on where the concrete is going, not which finish is fashionable this month.",
      },
      { type: "heading", text: "Standard concrete: clean and cost-effective" },
      {
        type: "paragraph",
        text: "A standard broom or machine finish is the workhorse. It is poured flat, given a light texture and cut into panels. It suits crossovers, shed slabs, service areas and driveways where the budget is the priority. With a good sealer it looks sharp, and the grey palette blends with almost any facade.",
      },
      {
        type: "paragraph",
        text: "Standard concrete shows marks more readily than aggregate, and in Perth's sun a plain grey slab can look flat. A tinted oxide or a charcoal-coloured border is an easy way to give it more depth without changing the finish.",
      },
      {
        type: "image",
        src: "/assets/work/driveway-standard-concrete.jpg",
        alt: "Standard concrete driveway with charcoal-tinted sections in front of a suburban home",
        caption: "Standard concrete with charcoal-toned sections — a practical driveway with some added contrast.",
      },
      { type: "heading", text: "Exposed aggregate: texture and durability" },
      {
        type: "paragraph",
        text: "Exposed aggregate washes back the surface paste to leave stone showing. It is the finish most homeowners picture when they think of a Perth driveway: grippy, forgiving of tyre marks and strong under foot and wheel. The trade-off is a rougher surface that is not as kind to bare feet or light furniture.",
      },
      { type: "heading", text: "Honed aggregate: the indoor-outdoor option" },
      {
        type: "paragraph",
        text: "Honed aggregate starts with the same stone mix but is ground back flat once cured. You get the look of aggregate with a smooth, sealed surface — popular for alfresco areas, patios and pool surrounds where people walk barefoot. It costs more than a standard finish because of the extra grinding and polishing, but it turns an outdoor room into a genuine extension of the house.",
      },
      {
        type: "list",
        items: [
          "Standard concrete — best for crossovers, slabs and budget-driven areas",
          "Exposed aggregate — best for driveways and paths that take heavy use",
          "Honed aggregate — best for alfresco areas, patios and pool surrounds",
          "Ask about sealing whichever finish you choose",
        ],
      },
      {
        type: "quote",
        text: "Matt and team did an amazing job with our alfresco. From quoting to scheduling and install, their service was friendly, efficient, reliable and quality impeccable.",
        author: "Kate Williams",
        source: "Google review",
      },
      {
        type: "paragraph",
        text: "Not sure which finish suits your space? Call or text 0404 229 729 and we will talk it through on site, with samples where it helps.",
      },
    ],
  },
  {
    slug: "pool-surrounds-honed-aggregate-baldivis",
    title: "Pool Surrounds That Stay Comfortable Underfoot",
    description:
      "Why honed and exposed aggregate work so well around Perth pools — grip, heat, maintenance and the details that keep a pool area looking sharp.",
    excerpt:
      "A pool surround has to handle wet feet, harsh sun and salt water. The finish you choose makes all the difference.",
    date: "2026-11-18",
    dateLabel: "November 18, 2026",
    readTime: "4 min read",
    author: "Complete Concrete WA",
    heroImage: "/assets/work/pool-surround-honed-aggregate.jpg",
    heroAlt: "Honed aggregate concrete pool surround in light grey around a rectangular backyard pool",
    blocks: [
      {
        type: "paragraph",
        text: "A pool surround is one of the hardest-working surfaces on a property. It is wet, sun-baked and walked on barefoot. Paving looks smart until the joints lift or the salt eats the pointing; plain concrete stays cool-ish but can turn slick. Aggregate concrete sits in the sweet spot for most Perth yards.",
      },
      { type: "heading", text: "Why aggregate works around water" },
      {
        type: "paragraph",
        text: "Exposed aggregate gives a textured surface that stays grippy when wet. Honed aggregate keeps the stone look but grinds the surface flat, so it is comfortable underfoot without being slippery. Both finishes form a continuous slab, which means no loose pavers and no sand-and-cement joints to top up.",
      },
      {
        type: "paragraph",
        text: "The light grey blends in the photos on this page are popular because they stay cooler in direct sun and hide water spots. Darker charcoal finishes look dramatic but heat up faster — worth considering if the pool gets full afternoon sun.",
      },
      {
        type: "image",
        src: "/assets/instagram/pool-surround-dark-aggregate.jpg",
        alt: "Dark charcoal aggregate concrete surrounding a backyard swimming pool with a glass fence",
        caption: "A darker charcoal aggregate surround — dramatic, but shade and sealing matter more on this finish.",
      },
      { type: "heading", text: "The details that make it last" },
      {
        type: "list",
        items: [
          "Falls set away from the pool and the house so water never sits",
          "Joints laid out so they do not meet the pool edge awkwardly",
          "Sealer chosen for wet areas and reapplied as needed",
          "Coping and edge details finished flush with the pool shell",
        ],
      },
      {
        type: "paragraph",
        text: "Around an existing pool, access for the truck and the pump is the first thing to sort out. On a tight lot, that planning starts at the quote — not on pour day.",
      },
      {
        type: "quote",
        text: "Perfectly laid exposed aggregate — couldn't be happier with the finish.",
        author: "Kyle Nesbitt",
        source: "Google review",
      },
      {
        type: "paragraph",
        text: "Thinking about a new pool surround this summer? Call or text 0404 229 729 to walk through finishes and scheduling.",
      },
    ],
  },
  {
    slug: "concrete-driveway-planning-baldivis",
    title: "Planning a Concrete Driveway in Baldivis: Prep, Crossovers & Timelines",
    description:
      "What a new build driveway involves in Baldivis — crossover approvals, site levels, access, pouring in hot weather and how long before you can park on it.",
    excerpt:
      "A driveway is a construction project, not a decoration. Here is what gets decided before the first barrow of concrete arrives.",
    date: "2026-11-14",
    dateLabel: "November 14, 2026",
    readTime: "5 min read",
    author: "Complete Concrete WA",
    heroImage: "/assets/work/driveway-standard-concrete.jpg",
    heroAlt:
      "Finished concrete driveway leading to a double garage in a suburban Perth street with limestone borders",
    blocks: [
      {
        type: "paragraph",
        text: "The driveway is usually the last big item on a new build — and the one that decides how the finished house presents from the street. In Baldivis and the surrounding suburbs, most driveways involve the same handful of steps, and the projects that go smoothly are the ones where those steps were planned before the pour.",
      },
      { type: "heading", text: "Start with the crossover" },
      {
        type: "paragraph",
        text: "The crossover is the section of driveway that crosses the verge and meets the road. On a new block it usually needs approval from the local council before construction, and in some estates the builder or developer has rules about width, materials and where it sits. Getting that sorted early stops a finished driveway from sitting behind a hold-up at the kerb.",
      },
      { type: "heading", text: "Levels and falls are decided on site" },
      {
        type: "paragraph",
        text: "A driveway has to do several things at once: meet the garage slab at the right height, meet the road or crossover grade, and fall away from the house so rainwater does not run toward the front door. The site visit sets those levels. It also checks access for the concrete truck and where the pump will stand on a tight street or a corner block.",
      },
      {
        type: "paragraph",
        text: "On coastal blocks, wind-blown sand and reactive soils can change the base design. That is another reason to look at the actual site rather than quoting from a plan.",
      },
      { type: "heading", text: "Pouring through a Perth summer" },
      {
        type: "paragraph",
        text: "Concrete cures fast in hot, windy weather. On a 38 degree day the surface can go off before it has been finished properly, so pours are often scheduled for early morning, or moved if the weather turns. After the pour, curing and slow drying matter — hosing or curing compound helps the slab reach its strength without cracking.",
      },
      {
        type: "list",
        items: [
          "Councils, estates and covenants can all affect crossover design",
          "Levels, drainage falls and truck access are settled at the site visit",
          "Hot weather changes pour timing and curing",
          "Keep vehicles off the new slab until it is properly cured",
        ],
      },
      {
        type: "quote",
        text: "Matt and his team did a great job. The whole process — from advice on the driveway, quoting, through to the finished product — was very professional.",
        author: "Timothy Lambert",
        source: "Google review",
      },
      {
        type: "paragraph",
        text: "Building in Baldivis or nearby? Call or text 0404 229 729 and we can look at your block before you commit to a layout.",
      },
    ],
  },
  {
    slug: "paths-stepping-stones-shed-slabs",
    title: "Paths, Stepping Stones & Shed Slabs: Small Projects, Done Right",
    description:
      "Why small concrete jobs still deserve proper prep — paths, stepping stones, garage pads and shed slabs around Perth homes.",
    excerpt:
      "The small jobs are where good preparation shows most: a level path, a slab that drains, stepping stones that stay put.",
    date: "2026-11-10",
    dateLabel: "November 10, 2026",
    readTime: "3 min read",
    author: "Complete Concrete WA",
    heroImage: "/assets/work/walkway-cream-aggregate.jpg",
    heroAlt:
      "Cream exposed aggregate walkway running along the side of a brick home behind a Colorbond fence",
    blocks: [
      {
        type: "paragraph",
        text: "Not every concrete project is a full driveway. Side paths, stepping stone runs, shed slabs and garage pads are the jobs that make a property work — and the ones where a shortcut in preparation is most obvious later.",
      },
      { type: "heading", text: "Paths that drain and stay level" },
      {
        type: "paragraph",
        text: "A side path collects everything the yard throws at it: runoff, leaves and whatever the dog drags in. The slab needs a steady fall away from the house and enough thickness to handle foot traffic and wheelie bins. Where a path runs beside a fence, the layout matters — leave room for fence posts and gate swing before the concrete goes down.",
      },
      {
        type: "image",
        src: "/assets/work/narrow-path-aggregate.jpg",
        alt: "Narrow exposed aggregate path between a brick wall and a fence with a downpipe",
        caption: "A narrow path is a tight pour — set-out and drainage have to be right the first time.",
      },
      { type: "heading", text: "Stepping stones that stay put" },
      {
        type: "paragraph",
        text: "Stepping stones work when each pad is bedded on a compacted base, not just sitting on sand. Spacing should suit the way people actually walk — roomy enough to stride, close enough not to stretch. A consistent finish and level across the run does most of the visual work.",
      },
      {
        type: "image",
        src: "/assets/work/shed-slab.jpg",
        alt: "New concrete shed slab under an open Colorbond carport structure",
        caption: "A shed slab is only as good as the base under it — this one is ready for the shed.",
      },
      { type: "heading", text: "Shed slabs and garage pads" },
      {
        type: "paragraph",
        text: "Slabs for sheds and garages carry serious loads, so thickness, mesh and compacted base all matter. The pad also has to sit above the surrounding ground and fall away from the structure. Getting the levels right at the start is what keeps water out of the shed for the next twenty years.",
      },
      {
        type: "quote",
        text: "Matt and his offsider did a great job on my garage pad. An easy person to work with, knowledgeable and does a fabulous job. Great eye for detail. Highly recommend.",
        author: "Kim B",
        source: "Google review",
      },
      {
        type: "paragraph",
        text: "Have a small job that needs doing properly? Call or text 0404 229 729 and we will take a look.",
      },
    ],
  },
  {
    slug: "what-baldivis-homeowners-say-about-complete-concrete-wa",
    title: "What Baldivis Homeowners Say About Working With Complete Concrete WA",
    description:
      "Communication, punctuality and a clean finish: what 15 five-star Google reviews reveal about working with Complete Concrete WA and Matt's team.",
    excerpt:
      "Fifteen five-star reviews keep coming back to the same things: straight answers, tidy work and a finish that looks the way it was promised.",
    date: "2026-11-06",
    dateLabel: "November 6, 2026",
    readTime: "4 min read",
    author: "Complete Concrete WA",
    heroImage: "/assets/work/driveway-brick-home-aggregate.jpg",
    heroAlt:
      "Exposed aggregate and standard concrete driveway leading to a brick home with a double garage",
    blocks: [
      {
        type: "paragraph",
        text: "Concrete work is hard to judge until it is finished. By the time a driveway or alfresco is poured, most of the decisions have already been made and most of the money has been spent. When we read through the Google reviews for Complete Concrete WA, one theme repeats: the process was as solid as the slab.",
      },
      { type: "heading", text: "Communication comes first" },
      {
        type: "paragraph",
        text: "Matt runs every project and stays on the tools. That means the person who quoted the job is the person you deal with on site — callbacks, schedule changes and scope questions all go to the same place. Homeowners notice. Reviews regularly mention being kept in the loop, including while Matt was away on leave.",
      },
      {
        type: "quote",
        text: "Matt was great to deal with from start to finish. Communicated while he was away on leave, was happy to line up a meeting time that was mutually convenient, and was clear and helpful with his suggestions on the job scope.",
        author: "Jonathan",
        source: "Google review",
      },
      { type: "heading", text: "Punctual, tidy and predictable" },
      {
        type: "paragraph",
        text: "A concrete pour brings trucks, barrows and mess. The reviews return again and again to the same point: the work happened when it was promised, and the site was left tidy. For renovations already under stress, that predictability is worth almost as much as the concrete itself.",
      },
      {
        type: "quote",
        text: "Doing house renovations is so stressful with the unprofessionalism of so many companies, so it was just a pleasure and a breath of fresh air dealing with Complete Concrete WA. Nothing went wrong, from start to finish — pure professionalism, attention to detail, everything explained, everything on time as needed.",
        author: "Dean Hunt",
        source: "Google review",
      },
      { type: "heading", text: "The finish speaks for itself" },
      {
        type: "paragraph",
        text: "The most common review line might be the simplest: people ask who did the work. Exposed aggregate, honed alfresco slabs, limestone, garage pads — the finish is what neighbours see every day.",
      },
      {
        type: "quote",
        text: "I have had so many people stop and comment on how good the driveway looks. It just demonstrates the quality of Complete Concrete's work.",
        author: "Timothy Lambert",
        source: "Google review",
      },
      { type: "heading", text: "What that means for your project" },
      {
        type: "list",
        items: [
          "One point of contact from quote to finish",
          "Clear scheduling and honest updates",
          "Prep, levels and drainage treated as part of the job",
          "A clean site and a finish you will be happy to show off",
        ],
      },
      {
        type: "paragraph",
        text: "Serving Baldivis, Rockingham, Kwinana, Wellard, Secret Harbour and the wider south metro. Call or text 0404 229 729, or request a free quote online.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
