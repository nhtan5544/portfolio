import SkillsGlobe from "./SkillsGlobe";

const experience = [
  ["2026 – Present", "Havago", "Mobile development with React Native, Expo and TypeScript."],
  ["2023 – Present", "Care For Kids", "Frontend work on tour bookings, childcare centre management, reviews and enquiries."],
  ["2022 – Present", "Sitesmart Technology", "Construction management software for web and mobile."],
  ["2020 – 2021", "Banking and e-commerce", "Customer and staff banking tools in Japan, a farm marketplace and online food ordering."],
];

export default function Experience() {
  return (
    <section id="experience" className="wrap block-space grid gap-4 md:grid-cols-[36%_1fr] md:grid-rows-[auto_1fr]">
      <div>
        <h2 className="heading">Experience</h2>
        <p className="text-muted-foreground">6+ years across 4 markets</p>
      </div>
      <ol className="ml-2 mt-3 md:col-start-2 md:row-span-2">
        {experience.map(([dates, title, description]) => (
          <li key={title} className="relative border-l pb-9 pl-7 last:border-transparent last:pb-0">
            <span className="absolute top-1.5 -left-1.5 size-3 rounded-full bg-primary ring-4 ring-background" />
            <p className="meta">{dates}</p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-1 leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ol>
      <SkillsGlobe />
    </section>
  );
}
