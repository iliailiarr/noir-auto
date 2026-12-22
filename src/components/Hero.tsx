import { ArrowRight } from "lucide-react";
import { images, stats } from "../data";
import type { CSSProperties } from "react";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* photo */}
      <div className="absolute inset-0">
        <img
          src={images.hero}
          alt="Матово-чёрный BMW M4 в тёмном дворе"
          className="hero-img h-full w-full object-cover object-[68%_50%] md:object-[60%_50%]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink/80 via-ink/20 to-transparent md:w-3/4" />
      </div>

      <div className="wrap relative z-10 flex flex-1 flex-col justify-center pb-10 pt-[120px] md:pt-[140px]">
        <p className="eyebrow rise" style={d(200)}>
          Студия детейлинга · Premium
        </p>

        <h1
          className="display rise mt-6 max-w-[15ch] text-[clamp(2.4rem,11vw,7.4rem)] text-bone md:mt-8 md:max-w-[16ch] lg:max-w-[18ch]"
          style={d(350)}
        >
          Совершенство в&nbsp;каждой детали
        </h1>

        <p className="lead rise mt-7 max-w-xl text-silver md:mt-9" style={d(550)}>
          NOIR AUTO возвращает автомобилю заводской блеск и защищает его на годы. Керамика, полировка, плёнка и уход
          руками мастеров, для которых мелочей не существует.
        </p>

        <div className="rise mt-9 flex flex-col gap-3 sm:flex-row md:mt-11" style={d(700)}>
          <a href="#services" className="btn btn-light">
            Наши услуги
            <ArrowRight size={16} />
          </a>
          <a href="#contact" className="btn btn-line">
            Записаться
          </a>
        </div>
      </div>

      {/* bottom strip */}
      <div className="relative z-10 border-t border-bone/15">
        <div className="wrap flex items-center justify-between gap-8 py-5 md:py-6">
          <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 lg:max-w-3xl">
            {stats.map((s) => (
              <li key={s.label} className="flex items-baseline gap-3">
                <span className="font-display text-2xl font-medium leading-none text-bone md:text-3xl">{s.value}</span>
                <span className="text-[11px] font-semibold uppercase leading-tight tracking-[0.14em] text-mist">
                  {s.label}
                </span>
              </li>
            ))}
          </ul>
          <a
            href="#about"
            aria-label="Прокрутить к разделу «О студии»"
            className="hidden items-center gap-4 text-[11px] font-bold uppercase tracking-[0.24em] text-silver transition-colors hover:text-white md:flex"
          >
            Листайте
            <span className="relative block h-12 w-px overflow-hidden bg-bone/25 scrollcue" />
          </a>
        </div>
      </div>
    </section>
  );
}
