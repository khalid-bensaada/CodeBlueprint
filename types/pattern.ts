export type CategorySlug = "creational" | "structural" | "behavioral";

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
};

export type Pattern = {
  slug: string;
  name: string;
  summary: string;
  category: CategorySlug;
  problem: string;
  principle: string;
  codeExample: string;
  pros: string[];
  cons: string[];
  useCases: string[];
};
