import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery } from "../data";
import { Reveal, SectionHead } from "./ui";

export default function Portfolio() {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(() => setIndex((i) => (i === null ? i : (i + 1) % gallery.length)), []);
  const prev = useCallback(() => setIndex((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, next, prev]);

  const item = index === null ? null : gallery[index];

  return (
    <section id="portfolio" className="section-pad bg-ink">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead eyebrow="Портфолио" title={<>Автомобили,<br />которые мы выпускаем</>} />
          <Reveal delay={150}>
            <a href="#contact" className="btn btn-line self-start md:self-auto">
              Хочу так же
              <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[260px] gap-3 sm:grid-cols-2 md:mt-16 md:auto-rows-[300px] lg:grid-cols-12 lg:auto-rows-[300px] lg:gap-4 xl:auto-rows-[320px]">
          {gallery.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 90} className={`${g.className} min-h-0`}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Открыть фото: ${g.title}`}
                className="group relative block h-full w-full overflow-hidden bg-steel text-left"
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  style={{ objectPosition: g.position }}
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent p-5 pt-16 md:p-6 md:pt-20">
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-silver">{g.tag}</span>
                    <span className="mt-1 block font-display text-xl uppercase tracking-wide text-bone md:text-2xl">
                      {g.title}
                    </span>
                  </span>
                  <span className="flex h-10 w-10 shrink-0 translate-y-2 items-center justify-center border border-bone/50 text-bone opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-[13px] text-mist">
          Фотографии носят иллюстративный характер и показывают уровень результата, к которому мы стремимся.
        </p>
      </div>

      {/* Lightbox */}
      {item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">{item.tag}</p>
              <p className="font-display text-xl uppercase tracking-wide">{item.title}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Закрыть"
              className="flex h-11 w-11 items-center justify-center border border-bone/30 transition-colors hover:bg-bone hover:text-ink"
            >
              <X size={20} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-20">
            <img
              src={item.src}
              alt={item.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-full max-w-full object-contain"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Предыдущее фото"
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-bone/30 bg-ink/70 transition-colors hover:bg-bone hover:text-ink md:left-6"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Следующее фото"
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-bone/30 bg-ink/70 transition-colors hover:bg-bone hover:text-ink md:right-6"
            >
              <ChevronRight size={22} />
            </button>
          </div>
          <p className="pb-5 text-center text-xs tracking-[0.2em] text-mist">
            {String((index ?? 0) + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
          </p>
        </div>
      )}
    </section>
  );
}
