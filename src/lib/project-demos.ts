export type Skin = {
  bg: string;
  ink: string;
  accent: string;
  dim: string;
  line: string;
  brand: string;
  demo: string;
};

export const SKINS: Record<string, Skin> = {
  default: {
    bg: "#151516",
    ink: "#e6e8ee",
    accent: "#7d9bd1",
    dim: "#1f2128",
    line: "#282a34",
    brand: "Siteify",
    demo: "chart",
  },
  adsify: {
    bg: "#0a0a14",
    ink: "#e4e4f0",
    accent: "#7c6cff",
    dim: "#151522",
    line: "#23233a",
    brand: "Adsify",
    demo: "match",
  },
  mabnasazan: {
    bg: "#e9e2d4",
    ink: "#1c1915",
    accent: "#b4552d",
    dim: "#d9d0bd",
    line: "#cfc5b0",
    brand: "Mabnasazan",
    demo: "arch",
  },
  paladium: {
    bg: "#141210",
    ink: "#f0ede8",
    accent: "#c9a86a",
    dim: "#1f1d19",
    line: "#2c2923",
    brand: "Paladium",
    demo: "fashion",
  },
  elaroze: {
    bg: "#f6f1ee",
    ink: "#2a2120",
    accent: "#c97b7b",
    dim: "#e9e0dc",
    line: "#e0d5d0",
    brand: "Elaroze",
    demo: "boutique",
  },
};

export const demoHTML = (demo: string, brand: string) => {
  const nav = `<div class="demo__nav"><b class="demo__brand">${brand}</b><span class="demo__menu"><i></i><i></i><i></i></span></div>`;
  const hero = (pill: string, title: string, sub: string) => `
    <div class="demo__hero">
      <span class="demo__pill">${pill}</span>
      <h4 class="demo__title">${title}</h4>
      <p class="demo__sub">${sub}</p>
    </div>`;

  switch (demo) {
    case "match":
      return `
        ${nav}
        ${hero("AI مچمیکر · اینفلوئنسر مارکتینگ", "کریتورِ درست، برای برندِ تو", "در ۳ ثانیه، بر اساس داده‌های واقعی")}
        <div class="demo__panel demo__panel--col">
          <div class="demo__search">
            <i class="demo__sicon"></i><span>حوزهٔ فعالیت برند را تایپ کن…</span>
          </div>
          <div class="demo__matchlist">
            <div class="demo__matchrow">
              <span class="demo__avatar"></span>
              <span class="demo__minfo">
                <b>کریتور پادکست</b>
                <i>پادکست · ۴۵۰k فالوور</i>
              </span>
              <span class="demo__matchscore">٪۹۸</span>
              <span class="demo__matchmeta">۸.۲٪ نرخ تعامل</span>
            </div>
            <div class="demo__matchrow">
              <span class="demo__avatar"></span>
              <span class="demo__minfo">
                <b>کریتور تکنولوژی</b>
                <i>تکنولوژی · ۱٫۲M فالوور</i>
              </span>
              <span class="demo__matchscore">٪۹۶</span>
              <span class="demo__matchmeta">۶.۷٪ نرخ تعامل</span>
            </div>
            <div class="demo__matchrow">
              <span class="demo__avatar"></span>
              <span class="demo__minfo">
                <b>کریتور سبک زندگی</b>
                <i>لایف‌استایل · ۸۹۰k فالوور</i>
              </span>
              <span class="demo__matchscore">٪۹۳</span>
              <span class="demo__matchmeta">۵.۴٪ نرخ تعامل</span>
            </div>
          </div>
          <span class="demo__kpi"><b>+٪۴۱۸</b><i>ساین‌آپ / ۳۰ روز</i></span>
        </div>`;
    case "arch":
      return `
        ${nav}
        ${hero("معماری · مهندسی ساختمان", "فضایی که اعتماد می‌سازد", "پروژه‌های معماری، به‌مثابهٔ داستان")}
        <div class="demo__panel demo__panel--col">
          <div class="demo__archmeta">
            <span><b>موقعیت</b><i>تهران، زعفرانیه</i></span>
            <span><b>سال</b><i>۱۴۰۴</i></span>
            <span><b>مساحت</b><i>۴٬۸۰۰ م²</i></span>
          </div>
          <img class="demo__archimg" src="/images/Azadi-Tower.webp" alt="" aria-hidden="true" />
        </div>`;
    case "fashion":
      return `
        ${nav}
        ${hero("فشن · پوشاک کامل", "سبک، نه تخفیف", "کالکشن کامل زنانه و مردانه")}
        <div class="demo__panel">
          <div class="demo__tiles">
            <div class="demo__tile">
              <div class="demo__tileblock" style="background:#2a2722"></div>
              <b>کت کژوال</b><i>از ۳٫۲</i>
            </div>
            <div class="demo__tile">
              <div class="demo__tileblock" style="background:#b99a6f"></div>
              <b>پالتو زمستانی</b><i>از ۵٫۸</i>
            </div>
            <div class="demo__tile">
              <div class="demo__tileblock" style="background:#3f322a"></div>
              <b>اکسسوری</b><i>از ۰٫۹</i>
            </div>
          </div>
          <span class="demo__kpi"><b>۲.۵×</b><i>ROAS ترافیک سرد</i></span>
        </div>`;
    case "boutique":
      return `
        ${nav}
        ${hero("لباس زیر · خرید مطمئن", "راحتی که حسش می‌کنی", "راهنمای سایز دقیق · خرید خصوصی")}
        <div class="demo__panel">
          <div class="demo__tiles">
            <div class="demo__tile">
              <div class="demo__tileblock" style="background:#d9bbb5"></div>
              <b>ست ساتن</b><i>از ۱٫۴</i>
            </div>
            <div class="demo__tile">
              <div class="demo__tileblock" style="background:#c2a09d"></div>
              <b>بند راحت</b><i>از ۰٫۸</i>
            </div>
            <div class="demo__tile">
              <div class="demo__tileblock" style="background:#e7cec9"></div>
              <b>پیژامه</b><i>از ۱٫۹</i>
            </div>
          </div>
          <span class="demo__kpi"><b>-٪۶۰</b><i>نرخ مرجوعی</i></span>
        </div>`;
    case "chart":
      return `
        ${nav}
        ${hero("فین‌تک · سرمایه‌گذاری", "سرمایه‌گذاری، بدون پیچیدگی", "پیش‌نمایش زندهٔ پرتفوی برای سرمایه‌گذار")}
        <div class="demo__panel">
          <span class="demo__kpi"><b>+٪۴۱۸</b><i>ساین‌آپ / ۳۰ روز</i></span>
          <span class="demo__kpi"><b>۶</b><i>بازدید VC / هفته</i></span>
          <svg class="demo__chart" viewBox="0 0 200 70" preserveAspectRatio="none">
            <path class="demo__grid" d="M0 35 H200 M0 52 H200"/>
            <path class="demo__area" d="M0 52 C24 48 40 40 62 42 C84 44 96 26 122 24 C148 22 170 12 200 8 V70 H0 Z"/>
            <path class="demo__line" d="M0 52 C24 48 40 40 62 42 C84 44 96 26 122 24 C148 22 170 12 200 8"/>
            <circle class="demo__dot" cx="122" cy="24" r="2.5"/>
          </svg>
        </div>`;
    default:
      return `${nav}${hero("", "", "")}`;
  }
};