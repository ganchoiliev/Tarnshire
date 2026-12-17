import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "./MobileNav";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/our-cleaners", label: "Our Cleaners" },
  { href: "/the-almanac", label: "The Almanac" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--color-neutral-100)] bg-[var(--color-bone)]">
      <div className="mx-auto flex items-center justify-between gap-4 px-4 py-7 md:px-14 md:py-9">
        <Wordmark size="lg" href="/" />

        {/* Desktop (lg+): nav links + primary booking CTA */}
        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label="Primary" className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link-underline text-[13px] font-medium uppercase text-[var(--color-neutral-500)] hover:text-[var(--color-ink)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-emphasis)]"
                style={{ letterSpacing: "var(--tracking-caption)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Button href="/about" variant="accent" size="md">
            About Tarnshire
          </Button>
        </div>

        {/* Mobile + tablet (below lg): primary booking CTA + menu trigger (opens an accessible panel) */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            href="/about"
            variant="accent"
            size="sm"
            showArrow={false}
            className="whitespace-nowrap"
          >
            About
          </Button>
          <MobileNav navLinks={navLinks} />
        </div>
      </div>
    </header>
  );
}
