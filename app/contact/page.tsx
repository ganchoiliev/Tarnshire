import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tarnshire is not taking bookings or enquiries at the moment.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Contact"
          headline="Get in touch."
          lede="Tarnshire is not taking bookings or enquiries at the moment."
        />
        <section className="py-16 md:py-24 bg-[var(--color-bone)]">
          <Container>
            <div className="border border-[var(--color-neutral-100)] rounded-[var(--radius-md)] bg-[var(--color-bone-soft)] p-8 md:p-12">
              <p
                className="text-[var(--color-ink)] font-medium"
                style={{
                  fontFamily: "var(--font-display-loaded), var(--font-display)",
                  fontSize: "var(--text-heading-lg)",
                }}
              >
                We&apos;re closed for now.
              </p>
              <p
                className="text-[var(--color-neutral-700)] mt-4"
                style={{ fontSize: "var(--text-body-lg)", lineHeight: 1.7 }}
              >
                Tarnshire isn&apos;t booking cleans or taking enquiries at the moment, so there&apos;s no one to contact here. Thank you for your interest.
              </p>
            </div>
            <div className="mt-12 flex flex-col gap-3">
              <p
                className="text-[var(--color-neutral-500)] uppercase"
                style={{ fontSize: "var(--text-caption)", letterSpacing: "var(--tracking-caption)" }}
              >
                Tarnshire · Manchester · Greater Manchester · United Kingdom
              </p>
              <p
                className="text-[var(--color-neutral-500)]"
                style={{ fontSize: "var(--text-caption)", lineHeight: 1.55 }}
              >
                Tarnshire is a trading name of Brushly Ltd, a company registered in England and Wales (Company No. 17056861). Registered office: 18 Howard Road, Reigate, RH2 7JE.
              </p>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
