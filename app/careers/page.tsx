import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/shared/PageHero";
import { Prose } from "@/components/shared/Prose";
import { CleanerShowcase } from "@/components/home/CleanerShowcase";
import { ClosedNotice } from "@/components/shared/ClosedNotice";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Become a Tarnshire cleaner. Self-employed, fairly paid, with your own recurring clients across Didsbury, Chorlton, and Withington. Five-working-day response.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Tarnshire · Careers",
    description: "Self-employed, fairly paid, recurring clients in your own borough.",
    url: "/careers",
    images: ["/img/1-5.jpg"],
  },
};

export default function CareersPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Careers"
          headline="Become a Tarnshire cleaner."
          lede="Self-employed, fairly paid, with your own recurring clients in your own borough. Tarnshire is not hiring at the moment."
        />

        <Prose eyebrow="What we offer" heading="The deal.">
          <ul>
            <li>
              <strong>Self-employed, not zero-hours.</strong> You&apos;re a contractor, not an employee. You set your weekly availability, you choose your recurring clients, you bill on a schedule that works for you.
            </li>
            <li>
              <strong>Fair pay.</strong> Our domestic cleans start at £45 per visit, with one cleaner per home. Our contractors take home a fair hourly rate, above the Manchester Living Wage, on every paid hour. Documented, on the contract, no game.
            </li>
            <li>
              <strong>Recurring clients, not piecework.</strong> The same customers every week or fortnight. Build relationships. Get good at one home, then another, then another.
            </li>
            <li>
              <strong>Equipment supplied or reimbursed.</strong> Tarnshire-branded equipment kit on first day, or full reimbursement for your existing professional kit.
            </li>
            <li>
              <strong>Insurance covered.</strong> Public liability insurance for every visit, covered by Tarnshire as part of the contractor agreement.
            </li>
          </ul>
        </Prose>

        <Prose eyebrow="What we look for" heading="The standards we hire to." background="bone-soft">
          <ul>
            <li>
              <strong>Six months minimum housekeeping experience.</strong> No trainees on the network. Demonstrable paid work behind you.
            </li>
            <li>
              <strong>UK right-to-work.</strong> Required by law. Document checked at interview.
            </li>
            <li>
              <strong>DBS clearance.</strong> We pay for the check. Cleared before first job.
            </li>
            <li>
              <strong>Two prior employer references.</strong> Contacted by our standards lead before a contract is offered.
            </li>
            <li>
              <strong>In-person trial clean.</strong> Paid at standard rate. Worked alongside our standards lead so we both know how the work will land.
            </li>
          </ul>
        </Prose>

        <CleanerShowcase />

        <ClosedNotice
          eyebrow="Not hiring"
          heading="We're not hiring right now."
          body="Tarnshire isn't taking on cleaners at the moment, so applications are closed and this page no longer collects any details."
        />
      </main>
      <SiteFooter />
    </>
  );
}
