import { useEffect, type CSSProperties, type ReactNode } from "react";

export function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <a
      href="#top"
      aria-label="NOIR AUTO — на главную"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <span
        aria-hidden
        className={`relative flex h-9 w-9 items-center justify-center border ${
          tone === "light" ? "border-bone/70" : "border-char/70"
        }`}
      >
        <span className={`absolute h-px w-5 rotate-[-45deg] ${tone === "light" ? "bg-bone" : "bg-char"}`} />
      </span>
      <span className="font-display text-[22px] font-semibold uppercase leading-none tracking-[0.2em]">
        Noir<span className={`ml-2 font-light ${tone === "light" ? "text-silver" : "text-mist"}`}>Auto</span>
      </span>
    </a>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`reveal ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Adds the `.in` class to every `.reveal` element when it enters the viewport. */
export function useRevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function SectionHead({
  eyebrow,
  title,
  text,
  tone = "dark",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={className}>
      <Reveal>
        <span className={`eyebrow ${tone === "light" ? "!text-mist" : ""}`}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="h2 mt-6">{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={160}>
          <p className={`lead mt-6 max-w-2xl ${tone === "light" ? "text-char/70" : "text-silver"}`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
