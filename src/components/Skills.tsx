const groups = [
  ["Web", "React, Next.js, TypeScript, JavaScript, HTML, CSS"],
  ["Mobile", "React Native, Expo, Expo Router"],
  ["UI & styling", "Tailwind CSS, MUI, Ant Design, Sass"],
  ["Tools & testing", "Git, Vite, Webpack, Jest"],
];

export default function Skills() {
  return (
    <section id="skills" className="wrap block-space grid gap-4 border-t md:grid-cols-[36%_1fr]">
      <h2 className="heading">Technical skills</h2>
      <dl className="divide-y">
        {groups.map(([name, items]) => (
          <div key={name} className="grid gap-2 py-5 first:pt-1 last:pb-0 sm:grid-cols-[9rem_1fr]">
            <dt className="font-semibold">{name}</dt>
            <dd className="text-muted-foreground">{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
