import { useState } from "react";
import { ArrowRight, Clock, Plus } from "lucide-react";
import { services } from "../data";
import { Reveal, SectionHead } from "./ui";

export default function Services({ onBook }: { onBook: (serviceId: string) => void }) {
  const [active, setActive] = useState(services[0].id);
  const current = services.find((s) => s.id === active)!;

  return (
    <section id="services" className="section-pad bg-coal">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead
            eyebrow="Услуги"
            title={<>Пять направлений.<br />Один стандарт</>}
          />
          <Reveal delay={200}>
            <p className="max-w-sm text-[15px] leading-relaxed text-mist">
              Стоимость ориентировочная и зависит от размера, состояния кузова и выбранных материалов. Точную смету
              согласуем после осмотра.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* list */}
          <Reveal className="lg:col-span-7">
            <ul className="border-t border-line">
              {services.map((s, i) => {
                const isOpen = s.id === active;
                return (
                  <li key={s.id} className="border-b border-line">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setActive(s.id)}
                        aria-expanded={isOpen}
                        aria-controls={`panel-${s.id}`}
                        id={`tab-${s.id}`}
                        className="group flex w-full items-center gap-4 py-6 text-left md:gap-7 md:py-8"
                      >
                        <span
                          className={`w-8 shrink-0 font-display text-sm tracking-[0.2em] transition-colors md:w-10 ${
                            isOpen ? "text-bone" : "text-mist"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block font-display text-[22px] font-medium uppercase leading-tight tracking-wide transition-all duration-500 sm:text-[28px] md:text-[34px] ${
                              isOpen ? "text-bone" : "text-silver/70 group-hover:translate-x-2 group-hover:text-bone"
                            }`}
                          >
                            {s.title}
                          </span>
                          <span className="mt-1 block text-[13px] text-mist md:text-sm">{s.short}</span>
                          <span className="mt-1.5 block font-display text-base tracking-wide text-silver sm:hidden">
                            {s.price}
                          </span>
                        </span>
                        <span className="hidden shrink-0 text-right font-display text-lg tracking-wide text-silver sm:block md:text-xl">
                          {s.price}
                        </span>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-500 ${
                            isOpen
                              ? "rotate-45 border-bone bg-bone text-ink"
                              : "border-line text-silver group-hover:border-silver"
                          }`}
                        >
                          <Plus size={16} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`panel-${s.id}`}
                      role="region"
                      aria-labelledby={`tab-${s.id}`}
                      className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-8 md:pl-[68px] md:pb-10">
                          {/* image inside accordion for tablet & phone */}
                          <div className="mb-6 aspect-[4/3] overflow-hidden bg-steel sm:aspect-[16/9] lg:hidden">
                            <img
                              src={s.image}
                              alt={s.alt}
                              loading="lazy"
                              className="h-full w-full object-cover"
                              style={{ objectPosition: s.position }}
                            />
                          </div>
                          <p className="max-w-xl text-[15.5px] leading-relaxed text-silver">{s.description}</p>
                          <ul className="mt-5 space-y-2.5">
                            {s.features.map((f) => (
                              <li key={f} className="flex items-start gap-3 text-[14.5px] text-bone/90">
                                <span className="mt-[10px] h-px w-4 shrink-0 bg-silver" />
                                {f}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">Стоимость</p>
                              <p className="font-display text-2xl tracking-wide text-bone">{s.price}</p>
                            </div>
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">Срок</p>
                              <p className="flex items-center gap-2 font-display text-2xl tracking-wide text-bone">
                                <Clock size={18} className="text-silver" />
                                {s.duration}
                              </p>
                            </div>
                            <a
                              href="#contact"
                              onClick={() => onBook(s.id)}
                              className="btn btn-line btn-sm sm:ml-auto"
                              tabIndex={isOpen ? 0 : -1}
                            >
                              Записаться
                              <ArrowRight size={15} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* sticky image, desktop only */}
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-steel">
                {services.map((s) => (
                  <img
                    key={s.id}
                    src={s.image}
                    alt={s.alt}
                    loading="lazy"
                    aria-hidden={s.id !== active}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-out ${
                      s.id === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                    }`}
                    style={{ objectPosition: s.position }}
                  />
                ))}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/90 to-transparent p-6 pt-20">
                  <p className="font-display text-xl uppercase tracking-wide">{current.title}</p>
                  <p className="font-display text-xl tracking-wide text-silver">{current.price}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
