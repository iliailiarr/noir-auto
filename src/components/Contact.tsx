import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, Check, ChevronDown, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_HREF, hours, services } from "../data";
import { Reveal, SectionHead } from "./ui";

type Values = {
  name: string;
  phone: string;
  car: string;
  service: string;
  date: string;
  comment: string;
  consent: boolean;
};
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", phone: "", car: "", service: "", date: "", comment: "", consent: false };

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Укажите имя (не менее 2 символов)";
  else if (!/^[A-Za-zА-Яа-яЁё\s'’.-]+$/.test(v.name.trim())) e.name = "Имя может содержать только буквы";

  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone.trim()) e.phone = "Укажите номер телефона";
  else if (digits.length < 10 || digits.length > 12) e.phone = "Введите номер полностью, например +7 (900) 000-00-00";

  if (v.car.trim().length < 2) e.car = "Укажите марку и модель автомобиля";
  if (!v.service) e.service = "Выберите услугу";
  if (v.date && v.date < todayISO()) e.date = "Выберите сегодняшнюю или более позднюю дату";
  if (!v.consent) e.consent = "Необходимо согласие на обработку данных";
  return e;
}

function formatDate(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

export default function Contact({ preset }: { preset: { id: string; n: number } | null }) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<Values | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // pre-select a service when the user clicks "Записаться" in the services list
  useEffect(() => {
    if (preset) {
      setValues((v) => ({ ...v, service: preset.id }));
      setErrors((e) => ({ ...e, service: undefined }));
    }
  }, [preset]);

  const set =
    (key: keyof Values) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const target = e.target as HTMLInputElement;
      const value = target.type === "checkbox" ? target.checked : target.value;
      setValues((v) => ({ ...v, [key]: value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setDone(values);
    requestAnimationFrame(() => successRef.current?.focus());
  };

  const reset = () => {
    setDone(null);
    setValues(empty);
    setErrors({});
  };

  const err = (k: keyof Values) => (errors[k] ? `err-${k}` : undefined);
  const serviceTitle = services.find((s) => s.id === done?.service)?.title;

  const Label = ({ htmlFor, children }: { htmlFor: string; children: string }) => (
    <label htmlFor={htmlFor} className="mb-1 block text-[11px] font-bold uppercase tracking-[0.2em] text-mist">
      {children}
    </label>
  );
  const Err = ({ k }: { k: keyof Values }) =>
    errors[k] ? (
      <p id={`err-${k}`} role="alert" className="mt-2 text-[13px] text-[#e8897c]">
        {errors[k]}
      </p>
    ) : null;

  return (
    <section id="contact" className="section-pad bg-ink">
      <div className="wrap">
        <SectionHead
          eyebrow="Контакты"
          title={<>Запишитесь<br />на осмотр</>}
          text="Оставьте заявку, и мы свяжемся с вами в рабочее время, чтобы подтвердить удобное время визита."
        />

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* info + map */}
          <div className="lg:col-span-5">
            <Reveal>
              <ul className="divide-y divide-line border-y border-line">
                <li className="flex gap-5 py-6">
                  <MapPin size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-silver" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">Адрес</p>
                    <p className="mt-1 text-[17px] text-bone">{ADDRESS}</p>
                    <p className="mt-1 text-[13px] text-mist">Адрес-заглушка для демонстрации</p>
                  </div>
                </li>
                <li className="flex gap-5 py-6">
                  <Clock size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-silver" />
                  <div className="flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">Часы работы</p>
                    <dl className="mt-2 space-y-1.5">
                      {hours.map((h) => (
                        <div key={h.days} className="flex justify-between gap-4 text-[16px]">
                          <dt className="text-silver">{h.days}</dt>
                          <dd className="text-bone">{h.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
                <li className="flex gap-5 py-6">
                  <Phone size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-silver" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">Телефон</p>
                    <a href={PHONE_HREF} className="ulink mt-1 block font-display text-2xl tracking-wide text-bone">
                      {PHONE_DISPLAY}
                    </a>
                    <p className="mt-1 text-[13px] text-mist">Номер-заглушка для демонстрации</p>
                  </div>
                </li>
                <li className="flex gap-5 py-6">
                  <Mail size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-silver" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist">Почта</p>
                    <a href={`mailto:${EMAIL}`} className="ulink mt-1 block break-all text-[17px] text-bone">
                      {EMAIL}
                    </a>
                  </div>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative mt-8 aspect-[4/3] overflow-hidden border border-line bg-graphite sm:aspect-[16/9] lg:aspect-[4/3]">
                <p className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-[0.2em] text-mist">
                  Загрузка карты…
                </p>
                <iframe
                  title="Карта: расположение студии NOIR AUTO"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=37.585%2C55.742%2C37.655%2C55.768&layer=mapnik&marker=55.755%2C37.62"
                  loading="lazy"
                  className="map-dark absolute inset-0 h-full w-full border-0"
                />
                <a
                  href="https://www.openstreetmap.org/?mlat=55.755&mlon=37.62#map=15/55.755/37.62"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 left-3 bg-ink px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-bone transition-colors hover:bg-bone hover:text-ink"
                >
                  Открыть карту
                </a>
              </div>
            </Reveal>
          </div>

          {/* form */}
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="border border-line bg-graphite p-6 sm:p-9 md:p-12">
                {done ? (
                  <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
                    <span className="flex h-14 w-14 items-center justify-center border border-bone text-bone">
                      <Check size={26} />
                    </span>
                    <h3 className="mt-8 font-display text-3xl font-medium uppercase leading-tight tracking-wide md:text-4xl">
                      Спасибо, {done.name.trim().split(/\s+/)[0]}! Заявка принята
                    </h3>
                    <p className="mt-4 max-w-md text-[16px] leading-relaxed text-silver">
                      Мы свяжемся с вами по номеру {done.phone} и подтвердим время визита.
                    </p>
                    <dl className="mt-8 divide-y divide-line border-y border-line text-[15px]">
                      <div className="flex justify-between gap-6 py-3">
                        <dt className="text-mist">Услуга</dt>
                        <dd className="text-right">{serviceTitle}</dd>
                      </div>
                      <div className="flex justify-between gap-6 py-3">
                        <dt className="text-mist">Автомобиль</dt>
                        <dd className="text-right">{done.car}</dd>
                      </div>
                      {done.date && (
                        <div className="flex justify-between gap-6 py-3">
                          <dt className="text-mist">Желаемая дата</dt>
                          <dd className="text-right">{formatDate(done.date)}</dd>
                        </div>
                      )}
                    </dl>
                    <p className="mt-6 text-[13px] leading-relaxed text-mist">
                      Это демонстрационная форма: введённые данные никуда не передаются и не сохраняются.
                    </p>
                    <button type="button" onClick={reset} className="btn btn-line mt-8">
                      Оформить ещё одну заявку
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={onSubmit} noValidate>
                    <h3 className="font-display text-3xl font-medium uppercase tracking-wide md:text-4xl">
                      Заявка на запись
                    </h3>
                    <p className="mt-2 text-[14.5px] text-mist">Поля со звёздочкой обязательны для заполнения.</p>

                    <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="f-name">Имя *</Label>
                        <input
                          id="f-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Как к вам обращаться"
                          value={values.name}
                          onChange={set("name")}
                          aria-invalid={!!errors.name}
                          aria-describedby={err("name")}
                          className="field"
                        />
                        <Err k="name" />
                      </div>
                      <div>
                        <Label htmlFor="f-phone">Телефон *</Label>
                        <input
                          id="f-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+7 (900) 000-00-00"
                          value={values.phone}
                          onChange={set("phone")}
                          aria-invalid={!!errors.phone}
                          aria-describedby={err("phone")}
                          className="field"
                        />
                        <Err k="phone" />
                      </div>
                      <div>
                        <Label htmlFor="f-car">Автомобиль *</Label>
                        <input
                          id="f-car"
                          name="car"
                          type="text"
                          placeholder="Марка и модель"
                          value={values.car}
                          onChange={set("car")}
                          aria-invalid={!!errors.car}
                          aria-describedby={err("car")}
                          className="field"
                        />
                        <Err k="car" />
                      </div>
                      <div>
                        <Label htmlFor="f-service">Услуга *</Label>
                        <div className="relative">
                          <select
                            id="f-service"
                            name="service"
                            value={values.service}
                            onChange={set("service")}
                            aria-invalid={!!errors.service}
                            aria-describedby={err("service")}
                            className={`field ${values.service ? "" : "!text-[#5f6168]"}`}
                          >
                            <option value="">Выберите услугу</option>
                            {services.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.title}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            size={18}
                            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-silver"
                          />
                        </div>
                        <Err k="service" />
                      </div>
                      <div className="sm:col-span-2">
                        <Label htmlFor="f-date">Желаемая дата</Label>
                        <input
                          id="f-date"
                          name="date"
                          type="date"
                          min={todayISO()}
                          value={values.date}
                          onChange={set("date")}
                          aria-invalid={!!errors.date}
                          aria-describedby={err("date")}
                          className="field sm:max-w-[calc(50%-1rem)]"
                        />
                        <Err k="date" />
                      </div>
                      <div className="sm:col-span-2">
                        <Label htmlFor="f-comment">Комментарий</Label>
                        <textarea
                          id="f-comment"
                          name="comment"
                          rows={3}
                          placeholder="Пожелания, состояние кузова, вопросы"
                          value={values.comment}
                          onChange={set("comment")}
                          className="field"
                        />
                      </div>
                    </div>

                    <div className="mt-8">
                      <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-snug text-silver">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={values.consent}
                          onChange={set("consent")}
                          aria-invalid={!!errors.consent}
                          aria-describedby={err("consent")}
                          className="peer sr-only"
                        />
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-silver ${
                            values.consent ? "border-bone bg-bone text-ink" : errors.consent ? "border-[#d9776a]" : "border-mist"
                          }`}
                        >
                          {values.consent && <Check size={14} strokeWidth={3} />}
                        </span>
                        Согласен на обработку персональных данных для связи по заявке
                      </label>
                      <Err k="consent" />
                    </div>

                    <button type="submit" className="btn btn-light mt-9 w-full sm:w-auto">
                      Отправить заявку
                      <ArrowRight size={16} />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
