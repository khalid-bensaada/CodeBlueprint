import type { Metadata } from "next";
import Link from "next/link";
import { openGraphDefaults } from "@/data/site";

const title = "CodeBlueprint | Découvrez les Design Patterns";
const description =
  "Ressources gratuites pour découvrir les Design Patterns avec TypeScript.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    ...openGraphDefaults,
    type: "website",
    title,
    description,
    url: "/",
  },
};

export default function Home() {
  return (
    <section className="flex flex-col items-center gap-6 py-20 text-center">
      <h1 className="font-display text-4xl font-bold text-foreground md:text-5xl">
        Découvrez les Design Patterns
      </h1>
      <p className="max-w-xl text-muted">{description}</p>
      <Link
        href="/catalogue"
        className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-white"
      >
        Voir le catalogue
      </Link>
    </section>
  );
}
