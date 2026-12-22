import heroImg from "./assets/hero-m4.jpg";
import aboutMaster from "./assets/about-master.jpg";
import aboutDetail from "./assets/about-detail.jpg";
import ceramicImg from "./assets/ceramic-m3.jpg";
import polishImg from "./assets/polish.jpg";
import ppfImg from "./assets/ppf.jpg";
import interiorImg from "./assets/interior.jpg";
import washImg from "./assets/wash.jpg";
import lamboImg from "./assets/g-lambo.jpg";
import whiteImg from "./assets/g-white.jpg";
import copperImg from "./assets/g-copper.jpg";
import nightImg from "./assets/g-night.jpg";
import wheelImg from "./assets/g-wheel.jpg";
import astonImg from "./assets/aston.jpg";

export const images = {
  hero: heroImg,
  aboutMaster,
  aboutDetail,
  compare: astonImg,
};

export const PHONE_DISPLAY = "+7 (495) 000-00-00";
export const PHONE_HREF = "tel:+74950000000";
export const EMAIL = "hello@noir-auto.example";
export const ADDRESS = "Москва, ул. Примерная, д. 12, стр. 3";

export const navLinks = [
  { href: "#about", label: "О студии" },
  { href: "#services", label: "Услуги" },
  { href: "#portfolio", label: "Портфолио" },
  { href: "#compare", label: "До и после" },
  { href: "#process", label: "Этапы" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contact", label: "Контакты" },
];

export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  price: string;
  duration: string;
  image: string;
  alt: string;
  position?: string;
};

export const services: Service[] = [
  {
    id: "ceramic",
    title: "Керамическое покрытие",
    short: "Глубокий блеск и защита на годы",
    description:
      "Нанокерамика образует твёрдый гидрофобный слой на лаке. Цвет становится глубже, грязь и реагенты не задерживаются на поверхности, а мойка занимает вдвое меньше времени.",
    features: ["Твёрдость слоя до 9H", "Защита от УФ и реагентов", "Гарантия на покрытие до 5 лет"],
    price: "от 45 000 ₽",
    duration: "2–3 дня",
    image: ceramicImg,
    alt: "Чёрный BMW M3 с глубоким глянцевым лаком на парковке",
    position: "50% 60%",
  },
  {
    id: "polish",
    title: "Полировка кузова",
    short: "Коррекция лака без компромиссов",
    description:
      "Мы удаляем голограммы, паутину и следы от мойки, снимая минимальный слой лака. Толщину контролируем толщиномером до и после каждого этапа.",
    features: ["Одно-, двух- и трёхэтапная коррекция", "Контроль толщины ЛКП", "Полировка оптики и хромированных элементов"],
    price: "от 28 000 ₽",
    duration: "1–2 дня",
    image: polishImg,
    alt: "Мастер полирует капот спорткара эксцентриковой машинкой",
    position: "50% 50%",
  },
  {
    id: "ppf",
    title: "Антигравийная плёнка",
    short: "Невидимая броня для кузова",
    description:
      "Прозрачный полиуретан защищает капот, бампер, крылья и пороги от сколов, песка и реагентов. Лёгкие царапины на плёнке самовосстанавливаются при нагреве.",
    features: ["Плёнка премиум-класса с самовосстановлением", "Раскрой по шаблонам, без резки на кузове", "Защита зон риска или кузова целиком"],
    price: "от 65 000 ₽",
    duration: "2–4 дня",
    image: ppfImg,
    alt: "Мастера натягивают прозрачную защитную плёнку на капот автомобиля",
    position: "55% 50%",
  },
  {
    id: "interior",
    title: "Химчистка салона",
    short: "Чистота, которую чувствуешь",
    description:
      "Деликатно очищаем кожу, алькантару, пластик и потолок. Подбираем составы под каждый материал и завершаем кондиционированием и защитной пропиткой.",
    features: ["Бережная чистка кожи и алькантары", "Озонирование и удаление запахов", "Защитная пропитка материалов"],
    price: "от 18 000 ₽",
    duration: "1 день",
    image: interiorImg,
    alt: "Чистый кожаный салон премиального автомобиля",
    position: "50% 50%",
  },
  {
    id: "wash",
    title: "Премиальная мойка",
    short: "Безопасный ручной уход",
    description:
      "Бесконтактная пена, двухвёдерная мойка, чистка колёсных арок и дисков, сушка воздухом и защитный состав на лак. Никаких царапин от щёток и грязных тряпок.",
    features: ["Бесконтактная предмойка пеной", "Деконтаминация лака и дисков", "Финишный гидрофобный слой"],
    price: "от 4 500 ₽",
    duration: "3–4 часа",
    image: washImg,
    alt: "Чёрный Bentley в густой пене во время ручной мойки",
    position: "50% 50%",
  },
];

export type GalleryItem = {
  id: string;
  src: string;
  title: string;
  tag: string;
  alt: string;
  position?: string;
  className: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "lambo",
    src: lamboImg,
    title: "Ночной спорткар",
    tag: "Керамика · Полировка",
    alt: "Чёрный спорткар на скорости в вечернем городе",
    position: "50% 55%",
    className: "sm:col-span-2 lg:col-span-8 lg:row-span-2",
  },
  {
    id: "white",
    src: whiteImg,
    title: "Белое купе",
    tag: "Премиальная мойка",
    alt: "Белое спортивное купе с каплями воды в подземном паркинге",
    position: "50% 55%",
    className: "lg:col-span-4",
  },
  {
    id: "copper",
    src: copperImg,
    title: "Медный GT",
    tag: "Полировка · Керамика",
    alt: "Спорткар медного цвета на чёрном фоне",
    position: "50% 60%",
    className: "lg:col-span-4",
  },
  {
    id: "night",
    src: nightImg,
    title: "Ночная парковка",
    tag: "Защитное покрытие",
    alt: "Чёрный BMW с хромированными дисками на ночной парковке",
    position: "70% 60%",
    className: "lg:col-span-5",
  },
  {
    id: "wheel",
    src: wheelImg,
    title: "Колёса и арки",
    tag: "Детейлинг дисков",
    alt: "Чёрный колёсный диск спорткара с жёлтым суппортом в пене",
    position: "35% 50%",
    className: "lg:col-span-7",
  },
];

export const steps = [
  {
    n: "01",
    title: "Осмотр",
    text: "Принимаем автомобиль, осматриваем кузов под специальным светом, замеряем толщину ЛКП и фиксируем состояние на фото. Вы видите всё, что видим мы.",
    meta: "30–60 минут",
    icon: "search",
  },
  {
    n: "02",
    title: "Подбор решения",
    text: "Предлагаем несколько вариантов под ваши задачи и бюджет, честно говорим, что нужно, а что нет. Согласовываем стоимость и сроки до начала работ.",
    meta: "Фиксированная смета",
    icon: "sliders",
  },
  {
    n: "03",
    title: "Выполнение работ",
    text: "Работаем в чистом боксе с контролируемым светом и температурой. Каждый этап проверяет второй мастер, а ключевые моменты фиксируем на фото.",
    meta: "От 3 часов до 4 дней",
    icon: "wrench",
  },
  {
    n: "04",
    title: "Выдача автомобиля",
    text: "Показываем результат при дневном и студийном свете, объясняем правила ухода и выдаём гарантийный паспорт с перечнем материалов.",
    meta: "Гарантийный паспорт",
    icon: "key",
  },
];

export const advantages = [
  {
    title: "Профессионализм",
    text: "Мастера проходят внутреннюю аттестацию и регулярно повышают квалификацию. Один специалист ведёт ваш автомобиль от приёмки до выдачи.",
  },
  {
    title: "Материалы премиум-класса",
    text: "Работаем только с сертифицированными составами и плёнками ведущих производителей. Партию и срок годности материала записываем в гарантийный паспорт.",
  },
  {
    title: "Точность и контроль качества",
    text: "Толщиномер, инспекционные лампы и чек-лист из 42 пунктов. Пока автомобиль не прошёл приёмку, мы не называем работу законченной.",
  },
];

export const stats = [
  { value: "9H", label: "твёрдость керамики" },
  { value: "42", label: "пункта приёмки" },
  { value: "5 лет", label: "гарантия на покрытие" },
  { value: "2", label: "мастера на каждом авто" },
];

export const reviews = [
  {
    name: "Александр К.",
    car: "BMW M4 Competition",
    service: "Керамическое покрытие",
    text: "Лак стал глубже, чем был в салоне. Особенно понравилось, что мне показали замеры толщины и объяснили, почему полировка нужна только в двух зонах.",
  },
  {
    name: "Мария Л.",
    car: "Porsche 911",
    service: "Антигравийная плёнка",
    text: "Плёнку на капоте и бампере вообще не видно, даже на ярком свету. Автомобиль отдали точно в срок, с фотоотчётом по каждому этапу.",
  },
  {
    name: "Дмитрий Р.",
    car: "Bentley Continental GT",
    service: "Химчистка салона",
    text: "Бережно обработали кожу и алькантару, ушёл запах, который не удавалось убрать два года. Сервис ощущается как в премиальном автосалоне.",
  },
];

export const hours = [
  { days: "Пн – Пт", time: "09:00 – 20:00" },
  { days: "Суббота", time: "10:00 – 18:00" },
  { days: "Воскресенье", time: "по записи" },
];

export const socials = [
  { label: "Telegram", href: "https://t.me/" },
  { label: "VK", href: "https://vk.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
  { label: "WhatsApp", href: "https://www.whatsapp.com/" },
];
