import { advantages } from "../data";
import { Reveal, SectionHead } from "./ui";

export default function Advantages() {
  return (
    <section id="advantages" className="section-pad bg-ink">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Преимущества"
              title={<>Почему выбирают NOIR&nbsp;AUTO</>}
              text="Мы не конкурируем ценой. Мы конкурируем результатом, который остаётся с вашим автомобилем на годы."
            />
          </div>

          <div className="lg:col-span-7">
            <ul className="border-t border-line">
              {advantages.map((a, i) => (
                <li key={a.title} className="border-b border-line">
                  <Reveal delay={i * 100}>
                    <article className="group grid gap-3 py-8 transition-colors duration-500 sm:grid-cols-[80px_1fr] md:py-10">
                      <span className="font-display text-4xl font-light leading-none text-line transition-colors duration-500 group-hover:text-silver md:text-5xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-[26px] font-medium uppercase tracking-wide transition-transform duration-500 group-hover:translate-x-1 md:text-[32px]">
                          {a.title}
                        </h3>
                        <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-silver">{a.text}</p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
