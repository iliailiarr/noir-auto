import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { images } from "../data";
import { Reveal, SectionHead } from "./ui";

const clamp = (v: number, min = 0, max = 100) => Math.min(max, Math.max(min, v));

const works = [
  "Трёхэтапная коррекция лака",
  "Удаление голограмм и паутины",
  "Керамическое покрытие 9H",
  "Детейлинг оптики и решётки",
];

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = (clientX: number) => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(clamp(((clientX - r.left) / r.width) * 100));
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    setTouched(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(e.clientX);
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") setPos((p) => clamp(p - step));
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") setPos((p) => clamp(p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    setTouched(true);
    e.preventDefault();
  };

  const imgClass = "pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[50%_55%]";

  return (
    <section id="compare" className="section-pad bg-coal">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="До и после"
              title={<>Разница<br />видна сразу</>}
              text="Потяните ползунок и сравните состояние лака до обработки и после полного цикла работ."
            />
            <Reveal delay={200}>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                {works.map((w) => (
                  <li key={w} className="flex items-center gap-4 py-4 text-[15px] text-bone/90">
                    <span className="h-px w-6 bg-silver" />
                    {w}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] leading-relaxed text-mist">
                Иллюстрация: состояние «до» воспроизведено для наглядного сравнения.
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-8">
            <div
              ref={box}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden bg-steel sm:aspect-[16/10] lg:aspect-[16/11]"
              style={{ touchAction: "pan-y" }}
            >
              {/* AFTER */}
              <img src={images.compare} alt="Автомобиль после обработки: ровный глубокий блеск лака" draggable={false} className={`${imgClass} paint-after`} />

              {/* BEFORE (clipped) */}
              <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                <img src={images.compare} alt="Тот же автомобиль до обработки: матовый лак с паутиной и налётом" draggable={false} className={`${imgClass} paint-before`} />
                <div className="dust-layer pointer-events-none absolute inset-0 opacity-60" />
              </div>

              {/* labels */}
              <span className="pointer-events-none absolute left-4 top-4 bg-ink/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-bone md:left-6 md:top-6">
                До
              </span>
              <span className="pointer-events-none absolute right-4 top-4 bg-bone px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-ink md:right-6 md:top-6">
                После
              </span>

              {/* handle */}
              <div
                role="slider"
                tabIndex={0}
                aria-label="Сравнение до и после"
                aria-orientation="horizontal"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                aria-valuetext={`Показано ${Math.round(pos)}% состояния «до»`}
                onKeyDown={onKey}
                className="group absolute inset-y-0 z-10 w-12 -translate-x-1/2 outline-none"
                style={{ left: `${pos}%` }}
              >
                <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-bone shadow-[0_0_0_1px_rgba(0,0,0,.25)]" />
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bone bg-ink/80 text-bone transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-bone">
                  <ChevronLeft size={18} className="-mr-1" />
                  <ChevronRight size={18} className="-ml-1" />
                </span>
              </div>

              {!touched && (
                <span className="pointer-events-none absolute inset-x-0 bottom-5 mx-auto w-fit bg-ink/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-silver">
                  Потяните ползунок
                </span>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
