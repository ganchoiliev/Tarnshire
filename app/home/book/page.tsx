import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/shared/PageHero";
import { ClosedNotice } from "@/components/shared/ClosedNotice";

export const metadata: Metadata = {
  title: "Not taking bookings · Tarnshire",
  description: "Tarnshire is not taking bookings at the moment.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/home/book" },
  openGraph: {
    title: "Tarnshire · Book your first clean",
    description:
      "Transparent pricing, same cleaner every visit, instant booking across M20, M21, and M14.",
    url: "/home/book",
    images: ["/img/1-3.jpg"],
  },
};

export default function BookingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Bookings"
          headline="Not taking bookings."
          lede="Tarnshire is not taking new bookings at the moment. Nothing on this site takes payment or collects your details."
        />
        <ClosedNotice
          heading="We're closed for now."
          body="We aren't booking cleans in Didsbury, Chorlton or Withington at the moment, so there is no way to book or pay through this site. Thank you for your interest."
        />
      </main>
      <SiteFooter />
    </>
  );
}
