"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks } from "@/data/navigation";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="text-sm font-medium text-foreground"
      >
        {isOpen ? "Fermer" : "Menu"}
      </button>
      {isOpen && (
        <nav className="absolute inset-x-0 top-full z-10 flex flex-col gap-4 border-b border-border bg-background px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm text-muted hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
