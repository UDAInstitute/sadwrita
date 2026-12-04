export type BookStatus =
  | "writing"
  | "editing"
  | "coming-soon"
  | "published";

export type Book = {
  archiveId: string;
  status: BookStatus;
  title: string;
  description: string;
  chapters: string[];
};

export const books: Book[] = [
  {
    archiveId: "SAD-BOK-001",
    status: "writing",
    title: "The Dogs of Kajola",
    description:
      "A meditation on what is passed down without being asked for — land, language, grief, and the quiet obligations of being born into a story already underway.",
    chapters: [
      "Kpaja Kpaja",
      "The Enforcer",
      "The Speaker",
      "The Debt",
      "The Long View",
    ],
  },
  {
    archiveId: "SAD-BOK-002",
    status: "editing",
    title: "The Path to Sight",
    description:
      "An inquiry into the deep time of stones, and what the mineral world can teach a species that has forgotten how to think on the scale of millennia.",
    chapters: [
      "Obaluaye",
      "The Cave of New Hope",
      "Mineral Time",
      "Deep Continuity",
      "The Long Archive",
    ],
  },
];
