import { PORTFOLIO_CATEGORY_LABELS } from "@/lib/site";

export type WorkProjectContent = {
  summary: string;
  overview: [string, string];
  highlights: string[];
  quote: { text: string; author: string; source: string };
  projectType: string;
};

export const WORK_PROJECT_CONTENT: Record<number, WorkProjectContent> = {
  1: {
    summary:
      "A freshly poured exposed aggregate driveway for a new build, with saw-cut lines, a clean border and warning tape still on the slab.",
    overview: [
      "New builds ask a lot of a driveway: it has to meet the garage slab, follow the crossover grade and still fall away from the house. On this Baldivis project, the set-out and levels were sorted before the pour so the finished driveway sits neatly between the neighbouring blocks.",
      "The stone blend gives the surface its depth, while formed borders and saw cuts keep the layout sharp. Once curing is complete, the aggregate is finished and sealed — ready for the first car to roll in.",
    ],
    highlights: [
      "Exposed aggregate finish with a uniform stone blend",
      "Saw-cut joints laid out in straight, even panels",
      "Falls set away from the house and garage",
      "Pour planned around the crossover and street access",
    ],
    quote: {
      text: "Matt and his team did a great job. The whole process — from advice on the driveway, quoting, through to the finished product — was very professional.",
      author: "Timothy Lambert",
      source: "Google review",
    },
    projectType: "Exposed aggregate driveway",
  },
  2: {
    summary:
      "A standard concrete driveway with charcoal-toned highlights, giving an established home a clean, practical entrance without the cost of an aggregate finish.",
    overview: [
      "Not every driveway needs exposed stone. This project uses a broomed standard finish for daily durability, with charcoal-tinted sections breaking up the run and tying the driveway to the roof and fence lines.",
      "The slab was laid in panels with joints set on the same grid as the garage and path. The plain finish keeps maintenance simple — sweep, hose, and reseal when needed.",
    ],
    highlights: [
      "Broom-finished standard concrete",
      "Charcoal-toned highlight sections",
      "Panel layout aligned with the garage and paths",
      "Hard-wearing finish for everyday use",
    ],
    quote: {
      text: "Fantastic job, right across the board. From the initial phone call to liaising with our gate installers, and last but not least, the quality of the pour and finish of the concrete itself. Highly recommend. 5 stars.",
      author: "Dan Smith",
      source: "Google review",
    },
    projectType: "Standard concrete driveway",
  },
  3: {
    summary:
      "A light honed aggregate pool surround, ground flat and finished for bare feet, with falls set to keep water away from the pool edge.",
    overview: [
      "Pool surrounds take more punishment than almost any other slab: sun, salt, splashing and constant foot traffic. Here, a light honed aggregate keeps the surface cool-toned and comfortable while the flat finish makes it easy to walk on barefoot.",
      "Falls were set away from the pool, and the layout was planned so joints avoided awkward points around the coping. Once ground back and sealed, the stone reads evenly across the whole surround.",
    ],
    highlights: [
      "Honed aggregate ground flat and smooth",
      "Light stone blend that stays cooler in the sun",
      "Falls planned away from the pool edge",
      "Sealed finish for wet-area durability",
    ],
    quote: {
      text: "Perfectly laid exposed aggregate — couldn't be happier with the finish.",
      author: "Kyle Nesbitt",
      source: "Google review",
    },
    projectType: "Honed aggregate pool surround",
  },
  4: {
    summary:
      "A honed aggregate alfresco floor that continues the living area outside — smooth underfoot, textured in appearance, and easy to sweep and hose.",
    overview: [
      "The alfresco sits directly off the living room, so the finish had to feel like an extension of the interior rather than a backyard slab. Honed aggregate gives that result: the aggregate look, ground back to a smooth surface.",
      "The pour was set out around the existing walls and posts, with joints placed to keep the floor reading as a single surface. The finished floor ties in with the neighbouring garden beds and paths.",
    ],
    highlights: [
      "Honed aggregate with a smooth, sealed surface",
      "Joints laid out to keep the floor visually continuous",
      "Level set to meet the interior floor cleanly",
      "Easy sweep-and-hose maintenance",
    ],
    quote: {
      text: "Matt and team did an amazing job with our alfresco. From quoting to scheduling and install, their service was friendly, efficient, reliable and quality impeccable.",
      author: "Kate Williams",
      source: "Google review",
    },
    projectType: "Honed aggregate alfresco",
  },
  5: {
    summary:
      "A narrow exposed aggregate side path between the house and fence, poured with tidy edges and a steady fall away from the wall.",
    overview: [
      "Side paths are tight, often awkward, and easy to get wrong. This path runs between a brick wall and a Colorbond fence with a downpipe discharging beside it — so the fall and the edge detail had to be carefully set.",
      "The exposed aggregate finish matches the driveway and alfresco, keeping the house consistent when viewed from any angle. A clean border finishes the slab neatly against the wall.",
    ],
    highlights: [
      "Exposed aggregate finish matched to the front driveway",
      "Steady fall away from the house",
      "Clean edge detail around downpipes",
      "Compact slab sized for foot traffic and bins",
    ],
    quote: {
      text: "Matt and team did an amazing job, from first consult, scheduling and doing the job itself… people keep asking me who did this amazing job. I would recommend Complete Concrete WA 100%.",
      author: "Maxwell Ihegboro",
      source: "Google review",
    },
    projectType: "Exposed aggregate path",
  },
  6: {
    summary:
      "An exposed aggregate porch and entry area, sized to frame the front door and connect the driveway to the house.",
    overview: [
      "The entry porch is the first concrete surface a visitor sees. On this home, exposed aggregate continues the finish from the driveway into the entry, giving the front of the house one coherent look.",
      "The pad was set out around the garage and front wall, with the surface kept level and edges formed straight. The stones are washed back evenly so the finish reads clean at the door.",
    ],
    highlights: [
      "Exposed aggregate entry and porch",
      "Finish matched to the main driveway",
      "Edges formed straight against the brickwork",
      "Layout connects entry, garage and driveway",
    ],
    quote: {
      text: "Done a wicked job on our exposed aggregate driveway! Punctual, professional and very high workmanship. Couldn't be happier.",
      author: "Johnny Parsons",
      source: "Google review",
    },
    projectType: "Exposed aggregate porch & entry",
  },
  7: {
    summary:
      "An exposed aggregate patio pouring around existing posts and ceiling lines, finished flush to the adjoining structure.",
    overview: [
      "Patios under an existing roof come with obstacles: posts, downpipes and tight access for the concrete. This job was poured around the structure with the slab level set to meet the surrounding ground without puddles.",
      "The exposed aggregate finish gives grip and texture underfoot, and its grey palette suits the surrounding brick and roof colours.",
    ],
    highlights: [
      "Concrete poured around existing posts and framework",
      "Exposed aggregate finish for grip",
      "Level set to drain away from the structure",
      "Access and pour sequence planned around the roof",
    ],
    quote: {
      text: "Doing house renovations is so stressful with the unprofessionalism of so many companies, so it was just a pleasure and a breath of fresh air dealing with Complete Concrete WA.",
      author: "Dean Hunt",
      source: "Google review",
    },
    projectType: "Exposed aggregate patio",
  },
  8: {
    summary:
      "A narrow exposed aggregate path along a fence line, finished with tight edges and a drainage fall built into the slab.",
    overview: [
      "This path had to fit between a fence and a wall with almost no margin. The set-out was adjusted around a stormwater downpipe and the existing footing, and the slab was formed to keep the surface clear of the fence.",
      "Exposed aggregate continues the finish used elsewhere on the property, so the tight path still looks intentional rather than an add-on.",
    ],
    highlights: [
      "Narrow-format exposed aggregate slab",
      "Drainage fall built into the path",
      "Formed around downpipes and footings",
      "Edges finished straight along the fence",
    ],
    quote: {
      text: "Matt and his offsider did a great job on my garage pad. An easy person to work with, knowledgeable and does a fabulous job. Great eye for detail. Highly recommend.",
      author: "Kim B",
      source: "Google review",
    },
    projectType: "Exposed aggregate pathway",
  },
  9: {
    summary:
      "A cream exposed aggregate walkway along a new home, finished with a light stone blend that blends with the brick and Colorbond fence.",
    overview: [
      "This side walkway picks up a lighter cream aggregate blend, which reads brighter than a standard grey finish in the shade between the house and fence. It is a practical choice on narrow blocks where the path gets little direct sun.",
      "The slab runs continuously from the front of the house to the rear yard, with joints spaced evenly and a fall set away from the wall.",
    ],
    highlights: [
      "Light cream aggregate blend",
      "Continuous walkway from front to rear",
      "Joints spaced evenly along the run",
      "Fall set away from the house wall",
    ],
    quote: {
      text: "Matt was great to deal with from start to finish… clear and helpful with his suggestions on the job scope.",
      author: "Jonathan",
      source: "Google review",
    },
    projectType: "Exposed aggregate walkway",
  },
  10: {
    summary:
      "A shed slab cast on a compacted base and set to fall away from the structure, ready for a Colorbond shed on a sloping block.",
    overview: [
      "A shed slab carries the whole weight of the structure, so the base, mesh and slab thickness all had to be right. The site was cut and compacted first, then the pad was formed above the surrounding ground and set to fall away from the shed.",
      "The slab was poured in one run to keep the surface level and the edges clean. It is now ready for the shed to be assembled on top.",
    ],
    highlights: [
      "Compacted base under the slab",
      "Slab set above surrounding ground",
      "Falls away from the shed structure",
      "Single pour for a level, even surface",
    ],
    quote: {
      text: "I have seen Matt's organisation, scheduling and quality workmanship first hand at an extremely high level. I would recommend Matt for any concrete works.",
      author: "Hayden Iuliano",
      source: "Google review",
    },
    projectType: "Shed slab",
  },
  11: {
    summary:
      "A limestone alfresco area with a fireplace, laid around the posts and finished as a relaxed outdoor living space.",
    overview: [
      "Limestone brings a warmer look than plain concrete and pairs naturally with timber posts and a stone fireplace. The alfresco was laid out around the existing structure, with the paving set level and the edges finished cleanly.",
      "The result is an outdoor room that feels connected to the house and the garden, and is tough enough to handle furniture, foot traffic and the occasional stray hose.",
    ],
    highlights: [
      "Limestone paving with a natural look",
      "Laid around posts and fireplace",
      "Level finish for outdoor furniture",
      "Edges finished cleanly against walls",
    ],
    quote: {
      text: "Complete Concrete did a fantastic limestone job in my backyard. It looks excellent, and as for the service — very professional and reliable. I highly recommend!",
      author: "Glen Potterton",
      source: "Google review",
    },
    projectType: "Limestone alfresco paving",
  },
  12: {
    summary:
      "An exposed aggregate driveway and crossover for an established brick home, with a wide apron and a neat connection to the street.",
    overview: [
      "This driveway had to connect an existing crossover to a double garage without cutting up the established garden. The slab was laid with a generous apron at the street and a clean border against the lawn.",
      "The exposed aggregate finish ties in with the brickwork and roof, and the sealed surface is straightforward to maintain through Perth summers.",
    ],
    highlights: [
      "Wide exposed aggregate apron at the street",
      "Neat borders against lawn and garden beds",
      "One continuous finish from crossover to garage",
      "Sealed surface for easy cleaning",
    ],
    quote: {
      text: "Such a hard-working team! Absolute perfectionists every time — would recommend 100%.",
      author: "Christina Rodrigues",
      source: "Google review",
    },
    projectType: "Exposed aggregate driveway & crossover",
  },
};

export function getWorkProject(item: {
  id: number;
  title: string;
  category: string;
}): WorkProjectContent {
  const content = WORK_PROJECT_CONTENT[item.id];
  if (content) return content;

  const categoryLabel = PORTFOLIO_CATEGORY_LABELS[item.category] ?? "Concrete work";

  return {
    summary: `${item.title} is a recent ${categoryLabel.toLowerCase()} project completed by Complete Concrete WA in Baldivis and Perth's south metro.`,
    overview: [
      "Every project starts with a site visit, a clear scope, and levels set to suit the block — long before the concrete truck arrives.",
      "Matt stays involved from the first quote through to the final finish, keeping the prep, the pour and the clean-up to the same standard.",
    ],
    highlights: [
      "Owner-led site visit and quote",
      "Base and drainage planned before the pour",
      "Clean site and tidy finish",
    ],
    quote: {
      text: "Perfectly laid exposed aggregate — couldn't be happier with the finish.",
      author: "Kyle Nesbitt",
      source: "Google review",
    },
    projectType: categoryLabel,
  };
}
