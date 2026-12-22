import { ArrowUp } from "lucide-react";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_HREF, navLinks, services, socials } from "../data";
import { Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-coal">
      <div className="wrap py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <Logo />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-mist">
              Студия детейлинга премиум-класса. Керамика, полировка, защитные плёнки и уход за автомобилем.
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ulink text-[12px] font-bold uppercase tracking-[0.18em] text-silver transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Навигация в подвале" className="lg:col-span-2 lg:col-start-5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-mist">Навигация</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="ulink text-[15px] text-bone/85 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 lg:col-start-7">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-mist">Услуги</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="ulink text-[15px] text-bone/85 transition-colors hover:text-white">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-mist">Контакты</h3>
            <address className="mt-5 space-y-3 text-[15px] not-italic text-bone/85">
              <p>{ADDRESS}</p>
              <p>
                <a href={PHONE_HREF} className="ulink">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p className="break-all">
                <a href={`mailto:${EMAIL}`} className="ulink">
                  {EMAIL}
                </a>
              </p>
              <p className="text-mist">Пн–Пт 09:00–20:00, Сб 10:00–18:00</p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-line pt-8 text-[13px] text-mist md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} NOIR AUTO. Демонстрационный сайт. Адрес, телефон и отзывы — условные.
          </p>
          <div className="flex items-center gap-6">
            <p>
              Фотографии:{" "}
              <a href="https://www.pexels.com/" target="_blank" rel="noopener noreferrer" className="ulink text-silver">
                Pexels
              </a>
            </p>
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-silver transition-colors hover:text-white"
            >
              Наверх
              <span className="flex h-9 w-9 items-center justify-center border border-line transition-colors hover:border-silver">
                <ArrowUp size={15} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
