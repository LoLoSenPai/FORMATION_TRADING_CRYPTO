import type { LessonSection as LessonSectionType } from "@/types/modules";

const kindStyles: Record<
  LessonSectionType["kind"],
  { label: string; className: string }
> = {
  concept: {
    label: "Concept",
    className: "border-white/10 bg-white/[0.045]"
  },
  deduction: {
    label: "Déduction",
    className: "border-signal-green/25 bg-signal-green/10"
  },
  trap: {
    label: "Piège",
    className: "border-signal-amber/25 bg-signal-amber/10"
  },
  example: {
    label: "Exemple",
    className: "border-signal-cyan/25 bg-signal-cyan/10"
  }
};

type LessonSectionProps = {
  section: LessonSectionType;
};

export function LessonSection({ section }: LessonSectionProps) {
  const style = kindStyles[section.kind];

  return (
    <section className={`rounded-lg border p-6 shadow-panel ${style.className}`}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-white">{section.title}</h2>
        <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/58">
          {style.label}
        </span>
      </div>
      <p className="max-w-3xl text-sm leading-7 text-white/72 md:text-base">
        {section.body}
      </p>
      {section.bullets ? (
        <ul className="mt-5 grid gap-3 text-sm text-white/72 md:grid-cols-3">
          {section.bullets.map((bullet) => (
            <li
              className="rounded-md border border-white/10 bg-black/20 p-4 leading-6"
              key={bullet}
            >
              {bullet}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
