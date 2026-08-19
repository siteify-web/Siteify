/** Per-project palette + demo skin, keyed by slug. */
export type Skin = {
  bg: string;
  ink: string;
  accent: string;
  dim: string;
  line: string;
  brand: string; // wordmark shown in the mini nav bar
  demo: string; // which mini-page variant to render
};

export const SKINS: Record<string, Skin> = {
  vaultline: {
    bg: "#0b0c10",
    ink: "#e6e8ee",
    accent: "#7d9bd1",
    dim: "#1a1d26",
    line: "#242a36",
    brand: "Vaultline",
    demo: "chart",
  },
  promptforge: {
    bg: "#f7f7f4",
    ink: "#101010",
    accent: "#24995a",
    dim: "#d9d9d2",
    line: "#e2e2da",
    brand: "Promptforge",
    demo: "form",
  },
  haloskin: {
    bg: "#0d0e12",
    ink: "#e7e4df",
    accent: "#c9a27e",
    dim: "#1c1c22",
    line: "#26262e",
    brand: "Haloskin",
    demo: "orb",
  },
  carbontrail: {
    bg: "#0f1410",
    ink: "#e3e7df",
    accent: "#9db77e",
    dim: "#1a2118",
    line: "#27301f",
    brand: "Carbontrail",
    demo: "calc",
  },
};

/**
 * Mini-page markup rendered inside each work frame. Every project gets a
 * different composition (chart / signup form / product orb / live calc) — the
 * "فرمِ مخصوصِ برند" point made visual. Real Persian copy + real UI widgets
 * so the preview reads like the actual brand site, not a wireframe.
 */
export const demoHTML = (demo: string, brand: string) => {
  const nav = `<div class="demo__nav"><b class="demo__brand">${brand}</b><span class="demo__menu"><i></i><i></i><i></i></span></div>`;
  const hero = (pill: string, title: string, sub: string) => `
    <div class="demo__hero">
      <span class="demo__pill">${pill}</span>
      <h4 class="demo__title">${title}</h4>
      <p class="demo__sub">${sub}</p>
    </div>`;
  switch (demo) {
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
    case "form":
      return `
        ${nav}
        ${hero("ابزار AI · YC W25", "پرامپت را بنویس، بقیه با ما", "دقیق‌ترین خروجی مدل، هر بار")}
        <div class="demo__panel">
          <span class="demo__wait">
            <b class="demo__waitnum">۱۲٬۰۰۰<b>+</b></b>
            <i class="demo__waitlbl">ویت‌لیست در هفتهٔ لانچ</i>
          </span>
          <form class="demo__form" action="#">
            <input type="email" placeholder="ایمیل شما" aria-label="ایمیل"/>
            <button type="button">شروع</button>
          </form>
        </div>`;
    case "orb":
      return `
        ${nav}
        ${hero("اسکین‌کر · مولکولی", "پوست، با منطقِ فرمول", "سیستم موشن شیمیایی برای برند سری A")}
        <div class="demo__panel">
          <svg class="demo__molec" viewBox="0 0 60 60">
            <circle cx="30" cy="30" r="20"/>
            <ellipse cx="30" cy="30" rx="20" ry="8"/>
            <ellipse cx="30" cy="30" rx="20" ry="14"/>
            <line x1="30" y1="10" x2="30" y2="50"/>
            <line x1="10" y1="30" x2="50" y2="30"/>
            <circle class="demo__atom" cx="30" cy="30" r="3"/>
            <circle class="demo__atom" cx="46" cy="20" r="2"/>
            <circle class="demo__atom" cx="20" cy="42" r="2"/>
          </svg>
          <div class="demo__shoplist">
            <span class="demo__prod"><b>سرم C</b><i>٪۱۸</i></span>
            <span class="demo__prod"><b>پاک‌کننده</b><i>٪۱۲</i></span>
            <span class="demo__prod"><b>محافظ</b><i>٪۲۰</i></span>
          </div>
        </div>`;
    case "calc":
      return `
        ${nav}
        ${hero("ESG · سازمانی", "اندازه بگیر، نه شعار", "هزینهٔ «نکردن» را زنده ببین")}
        <div class="demo__panel">
          <span class="demo__kpi"><b>-٪۲۷</b><i>هزینهٔ عدم اقدام / سال</i></span>
          <div class="demo__calc">
            <input type="text" value="۸٬۴۰۰" dir="ltr" aria-label="عدد" readonly/>
            <span class="demo__calcrow">
              <i>×</i><b class="demo__calcval">۱۲.۴</b><i>تن CO₂e</i>
            </span>
            <span class="demo__calcrow">
              <i>=</i><b class="demo__calcval">۱۰۴٬۱۶۰</b><i>تن / سال</i>
            </span>
          </div>
        </div>`;
    default:
      return `${nav}${hero("", "", "")}`;
  }
};
