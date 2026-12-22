import { Check } from "lucide-react";
import { images } from "../data";
import { Reveal, SectionHead } from "./ui";

const principles = [
  {
    n: "01",
    title: "Философия",
    text: "Автомобиль — это не просто транспорт, а продуманный дизайн, который заслуживает бережного отношения. Мы работаем медленно там, где это важно, и не делаем лишнего.",
  },
  {
    n: "02",
    title: "Подход",
    text: "Каждый кузов уникален. Мы начинаем с диагностики и подбираем только те процедуры, которые действительно нужны вашему автомобилю.",
  },
  {
    n: "03",
    title: "Стандарты качества",
    text: "Работаем по документированным регламентам, фиксируем этапы на фото и не выдаём автомобиль, пока результат не пройдёт двойную проверку.",
  },
];

const standards = [
  "Осмотр кузова под инспекционным светом",
  "Замер толщины лакокрасочного покрытия",
  "Сертифицированные материалы с указанием партии",
  "Фотофиксация каждого этапа работ",
  "Приёмка по чек-листу из 42 пунктов",
  "Гарантийный паспорт на каждую услугу",
];

export default function About() {
  return (
    <section id="about" className="on-light section-pad bg-bone text-char">
      <div className="wrap">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 xl:col-span-6">
            <SectionHead
              tone="light"
              eyebrow="О студии"
              title={
                <>
                  Мы не просто моем автомобили. Мы&nbsp;возвращаем им характер
                </>
              }
              text="NOIR AUTO — закрытая студия детейлинга для тех, кто ценит точность. Мы принимаем ограниченное число автомобилей в день, чтобы уделить каждому столько времени, сколько он действительно требует."
            />

            <Reveal delay={200}>
              <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {standards.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[15px] leading-snug text-char/80">
                    <Check size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-char" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6">
            <Reveal>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand sm:aspect-[5/4] lg:aspect-[4/5]">
                <img
                  src={images.aboutMaster}
                  alt="Мастер NOIR AUTO полирует кузов автомобиля"
                  loading="lazy"
                  className="h-full w-full object-cover object-[60%_30%] transition-transform duration-[1200ms] ease-out hover:scale-[1.04]"
                />
              </div>
            </Reveal>
            <Reveal delay={150} className="absolute -bottom-8 left-4 hidden w-[44%] sm:block lg:-left-12">
              <div className="aspect-[4/3] overflow-hidden border-[6px] border-bone bg-sand">
                <img
                  src={images.aboutDetail}
                  alt="Полировка кузова эксцентриковой машинкой крупным планом"
                  loading="lazy"
                  className="h-full w-full object-cover object-[35%_40%]"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-px border border-char/15 bg-char/15 md:mt-28 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 100} className="bg-bone">
              <article className="group h-full p-7 transition-colors duration-500 hover:bg-paper md:p-9">
                <span className="font-display text-sm tracking-[0.2em] text-mist">{p.n}</span>
                <h3 className="mt-5 font-display text-[26px] font-medium uppercase leading-tight tracking-wide">
                  {p.title}
                </h3>
                <p className="mt-4 text-[15.5px] leading-relaxed text-char/70">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
