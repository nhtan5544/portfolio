import Link from "next/link";
import { ArrowUpRight, CalendarDays, Check, ChevronDown, HardHat, Smartphone } from "lucide-react";
import { careForKidsCaseStudyPath } from "@/lib/site";

const otherProjects = [
  ["TWSS", "Inventory management", "2022 – Present"],
  ["Bizbookly", "Salon booking", "2021 – Present"],
  ["Japan Banking", "Loans and repayments", "2021"],
  ["Vegetable E-Commerce Website", "Farm marketplace", "2020 – 2021"],
  ["AZGO", "Transportation", "2020"],
  ["Domino Pizza Website", "Online ordering", "2020"],
  ["Module App Chat", "Freelance · Live chat", "2020"],
];

function BookingPreview() {
  return (
    <figure className="relative grid min-h-78 place-items-center overflow-hidden bg-[#e4e4ff] p-5 text-zinc-900 sm:min-h-96">
      <div aria-hidden="true" className="absolute size-110 rounded-full border border-white/70 ring-40 ring-white/20" />
      <div aria-hidden="true" className="relative w-full max-w-80 rounded-2xl bg-white p-5 shadow-xl shadow-indigo-900/10 transition-transform duration-200 motion-safe:group-hover:-translate-y-1 sm:p-6">
        <div className="flex items-center gap-3 text-xl font-semibold tracking-tight"><CalendarDays className="text-indigo-600" /> Book a tour</div>
        <div className="mt-5 text-sm font-medium">Wednesday, 16 December</div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-medium">
          {["9:00 am", "10:30 am", "1:00 pm"].map((time, index) => (
            <span key={time} className={`rounded-lg border py-2.5 ${index === 1 ? "border-indigo-600 bg-indigo-50 text-indigo-700" : "border-zinc-200"}`}>{time}</span>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-2 border-t border-zinc-100 pt-4 text-sm font-medium text-emerald-700">
          <Check size={20} className="rounded-full bg-emerald-100 p-0.5" /> Tour confirmed
        </div>
      </div>
      <figcaption className="absolute bottom-3 text-xs text-indigo-900/75">Booking flow illustration</figcaption>
    </figure>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-y bg-muted">
      <div className="wrap block-space">
        <h2 className="heading">Selected work</h2>
        <article className="group grid overflow-hidden rounded-2xl border bg-card md:grid-cols-2">
          <BookingPreview />
          <div className="p-6 lg:p-11">
            <p className="meta">Childcare · Australia &amp; New Zealand</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-tight">Care For Kids</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">I built a booking widget that lets parents schedule childcare tours. If a time slot fills up, they can pick another without retyping their details.</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["React", "Next.js", "TypeScript"].map(tag => <li key={tag} className="rounded-md border px-2.5 py-1 text-sm">{tag}</li>)}
            </ul>
            <Link className="mt-6 inline-flex items-center gap-1 font-medium text-primary hover:underline" href={careForKidsCaseStudyPath}>
              Read case study <ArrowUpRight size={18} />
            </Link>
          </div>
        </article>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <article className="panel">
            <HardHat className="mb-5 text-amber-600 dark:text-amber-400" size={30} />
            <p className="meta">Construction · Web &amp; mobile</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">Sitesmart Technology</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">Site managers track machinery, check worker licences and assign daily tasks across construction sites.</p>
          </article>
          <article className="panel">
            <Smartphone className="mb-5 text-primary" size={30} />
            <p className="meta">Childcare · iOS &amp; Android</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">Havago</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">Parents can find childcare providers, send enquiries and manage bookings for each child in one mobile app.</p>
          </article>
        </div>
        <details className="group mt-7">
          <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-sm font-medium hover:text-primary">
            <span className="group-open:hidden">View {otherProjects.length} more projects</span>
            <span className="hidden group-open:inline">Hide other projects</span>
            <ChevronDown size={16} className="group-open:rotate-180" />
          </summary>
          <ul className="mt-5 divide-y">
            {otherProjects.map(([title, category, period]) => (
              <li key={title} className="grid gap-1 py-4 text-sm text-muted-foreground sm:grid-cols-[2fr_2fr_1fr]">
                <strong className="font-medium text-foreground">{title}</strong>
                <span>{category}</span><span className="sm:text-right">{period}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
