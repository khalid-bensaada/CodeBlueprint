import type { Metadata } from "next";
import PatternCard from "@/components/PatternCard";
import { getPatterns } from "@/data/queries";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Parcourez les Design Patterns Creational, Structural et Behavioral.",
  alternates: { canonical: "/catalogue" },
};

export default function CataloguePage() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Catalogue
        </h1>
        <p className="text-muted">Choisissez un pattern pour lire son cours.</p>
      </header>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {getPatterns().map((pattern) => (
          <li key={pattern.slug}>
            <PatternCard pattern={pattern} />
          </li>
        ))}
      </ul>
    </section>
  );
}
