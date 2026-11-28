import "dotenv/config";
import { prisma } from "../src/lib/db";

const projects = [
  {
    id: 1,
    title: "Exposed Aggregate Driveway",
    category: "driveways",
    imageUrl: "/assets/work/driveway-exposed-aggregate.jpg",
  },
  {
    id: 2,
    title: "Standard Driveway with Charcoal Highlights",
    category: "driveways",
    imageUrl: "/assets/work/driveway-standard-concrete.jpg",
  },
  {
    id: 3,
    title: "Honed Aggregate Pool Surround",
    category: "outdoor",
    imageUrl: "/assets/work/pool-surround-honed-aggregate.jpg",
  },
  {
    id: 4,
    title: "Honed Aggregate Alfresco Floor",
    category: "outdoor",
    imageUrl: "/assets/work/alfresco-honed-aggregate.jpg",
  },
  {
    id: 5,
    title: "Exposed Aggregate Side Path",
    category: "aggregate",
    imageUrl: "/assets/work/side-path-exposed-aggregate.jpg",
  },
  {
    id: 6,
    title: "Exposed Aggregate Porch & Entry",
    category: "aggregate",
    imageUrl: "/assets/work/porch-exposed-aggregate.jpg",
  },
  {
    id: 7,
    title: "Exposed Aggregate Patio",
    category: "outdoor",
    imageUrl: "/assets/work/patio-exposed-aggregate.jpg",
  },
  {
    id: 8,
    title: "Narrow Aggregate Path",
    category: "aggregate",
    imageUrl: "/assets/work/narrow-path-aggregate.jpg",
  },
  {
    id: 9,
    title: "Cream Exposed Aggregate Walkway",
    category: "aggregate",
    imageUrl: "/assets/work/walkway-cream-aggregate.jpg",
  },
  {
    id: 10,
    title: "Shed Slab Ready to Build On",
    category: "outdoor",
    imageUrl: "/assets/work/shed-slab.jpg",
  },
  {
    id: 11,
    title: "Limestone Alfresco & Fireplace",
    category: "outdoor",
    imageUrl: "/assets/work/alfresco-limestone-paving.jpg",
  },
  {
    id: 12,
    title: "Exposed Aggregate Driveway & Crossover",
    category: "driveways",
    imageUrl: "/assets/work/driveway-brick-home-aggregate.jpg",
  },
];

async function main() {
  const base = new Date("2026-11-25T12:00:00Z").getTime();

  for (const [index, project] of projects.entries()) {
    const createdAt = new Date(base - index * 60_000);

    await prisma.portfolioItem.upsert({
      where: { id: project.id },
      update: {
        title: project.title,
        category: project.category,
        imageUrl: project.imageUrl,
        createdAt,
      },
      create: {
        ...project,
        createdAt,
      },
    });
  }

  console.log(`Seeded ${projects.length} portfolio items.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
