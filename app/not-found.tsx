import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center gap-4 py-20 text-center">
      <h1 className="font-display text-4xl font-bold">Page introuvable</h1>
      <p className="text-muted">La page demandée n’existe pas.</p>
      <Link
        href="/"
        className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-white"
      >
        Retour à l’accueil
      </Link>
    </section>
  );
}
