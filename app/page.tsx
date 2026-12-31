import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import HoverCard from "@/components/HoverCard";
import { categories } from "@/data/categories";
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
    <div className="space-y-16">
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

      <FadeIn>
        <section className="mx-auto max-w-3xl space-y-3 text-center">
          <h2 className="font-display text-2xl font-bold">
            Qu’est-ce qu’un Design Pattern ?
          </h2>
          <p className="text-muted">
            C’est une solution réutilisable à un problème fréquent de
            conception. Ce n’est pas du code à copier, mais un modèle à adapter
            à votre projet.
          </p>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="space-y-6">
          <h2 className="text-center font-display text-2xl font-bold">
            Les trois catégories
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <li key={category.slug}>
                <HoverCard>
                  <Link
                    href={`/catalogue/${category.slug}`}
                    className="flex h-full flex-col gap-3 rounded-lg border border-border p-6"
                  >
                    <h3 className="font-display text-xl font-bold text-primary">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted">{category.description}</p>
                  </Link>
                </HoverCard>
              </li>
            ))}
          </ul>
        </section>
      </FadeIn>
    </div>
  );
}
