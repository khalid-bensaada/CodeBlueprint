import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategoryBySlug,
  getPatternBySlug,
  getPatterns,
} from "@/data/queries";
import Breadcrumb from "@/components/Breadcrumb";

type PatternPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getPatterns().map((pattern) => ({ slug: pattern.slug }));
}

export async function generateMetadata({
  params,
}: PatternPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);

  if (!pattern) {
    return {};
  }

  return {
    title: pattern.name,
    description: pattern.summary,
    alternates: { canonical: `/patterns/${pattern.slug}` },
  };
}

export default async function PatternPage({ params }: PatternPageProps) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);

  if (!pattern) {
    notFound();
  }

  const category = getCategoryBySlug(pattern.category);
  const lists = [
    { name: "Avantages", items: pattern.pros },
    { name: "Limites", items: pattern.cons },
    { name: "Cas d’utilisation", items: pattern.useCases },
  ];

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          { name: "Catalogue", href: "/catalogue" },
          {
            name: category?.name ?? "",
            href: `/catalogue/${pattern.category}`,
          },
          { name: pattern.name },
        ]}
      />
      <header className="space-y-3">
        <Link
          href={`/catalogue/${pattern.category}`}
          className="text-sm font-medium text-primary"
        >
          {category?.name}
        </Link>
        <h1 className="font-display text-4xl font-bold text-foreground">
          {pattern.name}
        </h1>
        <p className="text-muted">{pattern.summary}</p>
      </header>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-bold">Problème résolu</h2>
        <p>{pattern.problem}</p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-bold">Principe</h2>
        <p>{pattern.principle}</p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-bold">Exemple TypeScript</h2>
        <pre className="overflow-x-auto rounded-lg bg-footer p-4 text-sm text-white">
          <code>{pattern.codeExample}</code>
        </pre>
      </section>

      {lists.map((list) => (
        <section key={list.name} className="space-y-2">
          <h2 className="font-display text-2xl font-bold">{list.name}</h2>
          <ul className="list-disc space-y-1 pl-5">
            {list.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
