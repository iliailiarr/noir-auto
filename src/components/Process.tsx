import { KeyRound, Search, SlidersHorizontal, Wrench } from "lucide-react";
import { steps } from "../data";
import { Reveal, SectionHead } from "./ui";

const icons = {
  search: Search,
  sliders: SlidersHorizontal,
  wrench: Wrench,
  key: KeyRound,
} as const;

export default function Process() {
  return (
    <section id="process" className="on-light section-pad bg-sand text-char">
      <div className="wrap">
        <SectionHead
          tone="light"
          eyebrow="Этапы работы"
          title={<>Четыре шага<br />к идеальному результату</>}
        />

        <div className="mt-14 grid gap-px border border-char/15 bg-char/15 md:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <Reveal key={s.n} delay={i * 100} className="bg-sand">
                <article className="group relative flex h-full flex-col p-7 transition-colors duration-500 hover:bg-char hover:text-bone md:p-9">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-6xl font-light leading-none tracking-tight text-char/25 transition-colors duration-500 group-hover:text-bone/30 md:text-7xl">
                      {s.n}
                    </span>
                    <Icon size={26} strokeWidth={1.4} />
                  </div>
                  <h3 className="mt-10 font-display text-[28px] font-medium uppercase leading-tight tracking-wide">
                    {s.title}
                  </h3>
                  <p className="mt-4 flex-1 text-[15.5px] leading-relaxed text-char/70 transition-colors duration-500 group-hover:text-silver">
                    {s.text}
                  </p>
                  <p className="mt-8 border-t border-char/20 pt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-mist transition-colors duration-500 group-hover:border-bone/20">
                    {s.meta}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
