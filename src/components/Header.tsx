import { useEffect, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "./ui";
import { navLinks, PHONE_DISPLAY, PHONE_HREF } from "../data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll while the mobile menu is open + close on Esc / when resized to desktop
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative z-[2] transition-colors duration-500 ${
          scrolled || open ? "border-b border-line bg-ink/95" : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Основная навигация" className="hidden xl:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="ulink text-[12.5px] font-semibold uppercase tracking-[0.16em] text-bone/80 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PHONE_HREF}
              className="hidden items-center gap-2 text-[13px] font-semibold tracking-wide text-bone/80 transition-colors hover:text-white 2xl:flex"
            >
              <Phone size={15} strokeWidth={1.8} />
              {PHONE_DISPLAY}
            </a>
            <a href="#contact" className="btn btn-light btn-sm hidden sm:inline-flex">
              Записаться
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              className="flex h-11 w-11 items-center justify-center border border-bone/30 text-bone transition-colors hover:bg-bone hover:text-ink xl:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-[1] bg-ink pt-[72px] transition-all duration-500 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="wrap flex h-full flex-col overflow-y-auto pb-10 pt-6">
          <nav aria-label="Мобильная навигация">
            <ul className="divide-y divide-line border-y border-line">
              {navLinks.map((l, i) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={close}
                    tabIndex={open ? 0 : -1}
                    style={{ transitionDelay: open ? `${100 + i * 45}ms` : "0ms" }}
                    className={`group flex items-center justify-between py-4 font-display text-[28px] uppercase tracking-wide text-bone transition-all duration-500 hover:pl-2 hover:text-white sm:text-[34px] ${
                      open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  >
                    {l.label}
                    <ArrowRight
                      size={20}
                      className="text-mist transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-5 pt-10">
            <a href="#contact" onClick={close} tabIndex={open ? 0 : -1} className="btn btn-light w-full">
              Записаться
              <ArrowRight size={16} />
            </a>
            <a
              href={PHONE_HREF}
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-silver"
            >
              <Phone size={16} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
