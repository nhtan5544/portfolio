import type { Metadata } from "next";
import Link from "next/link";
import { careForKidsCaseStudyPath } from "@/lib/site";

const title = "Care For Kids — Childcare Tour Booking Widget";
const description = "A Next.js frontend case study on booking childcare tours and preserving parents’ details when their selected time is no longer available.";
const socialImage = {
  url: "/opengraph-image",
  alt: "Nguyen Huu Tan — Frontend Developer",
};

export const metadata: Metadata = {
  title: "Care For Kids Booking Widget",
  description,
  alternates: { canonical: careForKidsCaseStudyPath },
  openGraph: {
    type: "article",
    url: careForKidsCaseStudyPath,
    title,
    description,
    siteName: "Nguyen Huu Tan Portfolio",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

export default function CareForKidsCaseStudy() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-20">
      <Link
        href="/#projects"
        prefetch={false}
        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-accent-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <span aria-hidden="true">←</span> Back to projects
      </Link>

      <article className="mt-7 space-y-8 text-base leading-relaxed text-muted-foreground">
        <header className="space-y-4 border-b border-border pb-7">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{title}</h1>
          <p className="text-sm font-medium">Frontend Developer · Next.js</p>
        </header>

        <p>
          Care For Kids connects families with childcare providers in Australia and New Zealand.
          Its embeddable booking widget lets parents choose a time and book an in-person tour
          directly from the widget.
        </p>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">My contribution</h2>
          <p>
            I built the frontend booking flow. I displayed available time slots, let parents
            select a slot and enter their details, connected the form to the booking API,
            and showed a confirmation once the booking succeeded.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">
            Handling a slot that&apos;s no longer available
          </h2>
          <p>
            A time slot can be booked by someone else while a parent is filling out the form.
            When the booking API reports that the selected slot is taken, the widget refreshes
            the list of available times and keeps the details the parent already entered.
          </p>
          <p className="font-semibold text-foreground">
            The parent can choose another time and submit again without re-entering their information.
          </p>
        </section>
      </article>
    </main>
  );
}
