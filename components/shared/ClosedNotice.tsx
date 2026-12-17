import Link from "next/link";
import { Container } from "@/components/ui/Container";

type ClosedNoticeProps = {
  eyebrow?: string;
  heading: string;
  body: string;
};

/**
 * Shown in place of every form that used to write to the database
 * (booking, quote, careers, contact). Tarnshire is not trading, so
 * nothing on the site collects details or takes payment.
 */
export function ClosedNotice({ eyebrow = "Not taking bookings", heading, body }: ClosedNoticeProps) {
  return (
    <section className="py-16 md:py-24 bg-[var(--color-bone)]">
      <Container width="narrow">
        <div className="border border-[var(--color-neutral-100)] rounded-[var(--radius-md)] bg-[var(--color-bone-soft)] p-8 md:p-12">
          <p
            className="text-[var(--color-mineral)] font-medium uppercase mb-4"
            style={{ fontSize: "var(--text-label)", letterSpacing: "var(--tracking-label)" }}
          >
            {eyebrow}
          </p>
          <h2
            className="font-medium text-[var(--color-ink)] mb-6"
            style={{
              fontFamily: "var(--font-display-loaded), var(--font-display)",
              fontSize: "var(--text-display-md)",
              lineHeight: 1.05,
              letterSpacing: "var(--tracking-heading)",
            }}
          >
            {heading}
          </h2>
          <p
            className="text-[var(--color-neutral-700)]"
            style={{ fontSize: "var(--text-body-lg)", lineHeight: 1.7 }}
          >
            {body}
          </p>
          <Link
            href="/"
            className="inline-block mt-8 text-[var(--color-ink)] font-medium underline underline-offset-4 decoration-[0.5px] hover:text-[var(--color-mineral)] transition-colors duration-[var(--duration-fast)]"
          >
            Back to the home page
          </Link>
        </div>
      </Container>
    </section>
  );
}
