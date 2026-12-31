import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import PatternCard from "@/components/PatternCard";
import { categories } from "@/data/categories";
import { getCategoryBySlug, getPatternsByCategory } from "@/data/queries";
import { openGraphDefaults } from "@/data/site";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {};
  }

  const title = `Patterns ${category.name}`;
  const description = category.description;
  const url = `/catalogue/${category.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...openGraphDefaults,
      type: "website",
      title,
      description,
      url,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <section className="space-y-8">
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          { name: "Catalogue", href: "/catalogue" },
          { name: category.name },
        ]}
      />
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-foreground">
          {category.name}
        </h1>
        <p className="text-muted">{category.description}</p>
      </header>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {getPatternsByCategory(category.slug).map((pattern) => (
          <li key={pattern.slug}>
            <PatternCard pattern={pattern} />
          </li>
        ))}
      </ul>
    </section>
  );
}
