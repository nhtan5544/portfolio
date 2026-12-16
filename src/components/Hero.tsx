import Image from "next/image";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { cvRequest } from "@/lib/site";
import Links from "./Links";

export default function Hero() {
  return (
    <section id="about" className="wrap grid grid-cols-[auto_1fr] items-center gap-x-5 py-12 md:grid-cols-[1fr_34%] md:gap-x-10 md:py-20 lg:py-24">
      <div className="relative isolate size-20 md:col-start-2 md:row-span-2 md:row-start-1 md:mr-5 md:aspect-square md:size-auto md:w-[93%] md:justify-self-end">
        <div className="absolute inset-0 -z-10 hidden rotate-6 rounded-[2rem] bg-accent md:block" />
        <Image src="/image.png" alt="Nguyen Huu Tan" fill priority sizes="(min-width: 768px) 360px, 80px"
          className="rounded-full object-cover md:rounded-[2rem]" />
        <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" className="absolute -top-8 -right-7 hidden size-15 text-primary md:block">
          <path d="M8 29L14 5M28 37L48 16M36 54L59 50" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>
      <p className="flex items-center gap-3 text-sm font-medium text-muted-foreground md:self-end">
        <span className="ml-1 size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
        Available for work
      </p>
      <div className="col-span-2 mt-5 md:col-span-1 md:self-start">
        <h1 className="text-[clamp(2.125rem,9.7vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.055em] md:text-[clamp(2.5rem,5.35vw,4rem)]">Nguyen Huu Tan</h1>
        <p className="mt-2 text-2xl font-medium tracking-tight text-primary lg:text-[2rem]">Frontend Developer</p>
        <p className="mt-5 max-w-[34rem] leading-relaxed text-muted-foreground lg:text-lg">
          I have <strong className="font-semibold text-foreground">6+ years</strong> of experience building web apps with React, Next.js and TypeScript for clients in Australia, New Zealand, Japan and Vietnam.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="action primary-action" href={cvRequest}><Mail /> Request CV</a>
          <a className="action outline-action" href="#projects">View work <ArrowDown /></a>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-y-4 text-sm text-muted-foreground">
          <span className="mr-5 flex items-center gap-2 sm:border-r sm:pr-5"><MapPin size={17} /> Ho Chi Minh City, Vietnam</span>
          <Links />
        </div>
      </div>
    </section>
  );
}
