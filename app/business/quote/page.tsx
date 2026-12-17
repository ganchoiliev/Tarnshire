import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/shared/PageHero";
import { ClosedNotice } from "@/components/shared/ClosedNotice";

export const metadata: Metadata = {
  title: "Request a quote · Tarnshire For Business",
  description: "Tarnshire is not taking quote requests at the moment.",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Tarnshire — Request a quote",
    description:
      "Commercial cleaning across Greater Manchester. Quote within 24 hours, walkthrough within 5 working days.",
    images: ["/img/1-4.jpg"],
  },
};

export default function QuotePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Quotes"
          headline="Not taking quote requests."
          lede="Tarnshire is not taking on commercial work at the moment."
        />
        <ClosedNotice
          eyebrow="Not taking quotes"
          heading="We're closed for now."
          body="We aren't quoting for commercial cleaning at the moment, so this page no longer collects any details. Thank you for your interest."
        />
      </main>
      <SiteFooter />
    </>
  );
}
