import { Info, Star } from "lucide-react";
import { reviews } from "../data";
import { Reveal, SectionHead } from "./ui";

export default function Reviews() {
  return (
    <section id="reviews" className="on-light section-pad bg-bone text-char">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead tone="light" eyebrow="Отзывы" title={<>Говорят клиенты</>} />
          <Reveal delay={150}>
            <p className="flex max-w-md items-start gap-3 border border-char/25 px-5 py-4 text-[13.5px] leading-relaxed text-char/80">
              <Info size={18} className="mt-0.5 shrink-0" />
              Демонстрационные отзывы. Это примеры оформления, а не мнения реальных клиентов.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3 lg:gap-5">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 100}>
              <figure className="flex h-full flex-col bg-paper p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(0,0,0,.35)] md:p-9">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-char" aria-label="Оценка 5 из 5">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={16} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <span className="border border-char/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-mist">
                    Пример
                  </span>
                </div>
                <blockquote className="mt-7 flex-1 text-[16px] leading-[1.75] text-char/85">«{r.text}»</blockquote>
                <figcaption className="mt-8 border-t border-char/15 pt-5">
                  <p className="font-display text-xl uppercase tracking-wide">{r.name}</p>
                  <p className="mt-1 text-[13px] text-mist">
                    {r.car} · {r.service}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
