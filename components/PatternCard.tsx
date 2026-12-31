import Link from "next/link";
import HoverCard from "@/components/HoverCard";
import { getCategoryBySlug } from "@/data/queries";
import type { Pattern } from "@/types/pattern";

export default function PatternCard({ pattern }: { pattern: Pattern }) {
  return (
    <HoverCard>
      <article className="flex h-full flex-col gap-3 rounded-lg border border-border p-6">
        <span className="text-xs font-medium uppercase text-primary">
          {getCategoryBySlug(pattern.category)?.name}
        </span>
        <h2 className="font-display text-xl font-bold text-foreground">
          {pattern.name}
        </h2>
        <p className="text-sm text-muted">{pattern.summary}</p>
        <Link
          href={`/patterns/${pattern.slug}`}
          className="mt-auto text-sm font-medium text-primary hover:underline"
        >
          Lire le cours {pattern.name}
        </Link>
      </article>
    </HoverCard>
  );
}
