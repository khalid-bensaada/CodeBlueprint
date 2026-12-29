import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { navLinks } from "@/data/navigation";

export default function Header() {
  return (
    <header className="relative border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="rounded-md bg-primary px-2 py-1 font-mono text-xs font-bold text-white">
            {"</>"}
          </span>
          <span className="font-display text-lg font-bold text-foreground">
            CodeBlueprint
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
