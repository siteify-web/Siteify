export type Dict = {
  cursor: { readCase: string; nextUp: string };
  preloader: { label: string };
  header: { menu: string; close: string; home: string };
  menu: {
    title: string;
    items: { no: string; label: string; href: string }[];
    sayHi: string;
    elsewhere: string;
    status: string;
    statusValue: string;
    bottomLeft: string;
    bottomRight: string;
  };
  hero: {
    words1: string[];
    words2a: string[];
    words2b: string[];
    accentWord: string;
    words3: string[];
    sub1: string;
    sub2: string;
    sub3: string;
    scroll: string;
    brand: string;
    tagline: string;
    status: string[];
  };
  manifesto: {
    label: string;
    words: string[];
    accentWords: string[];
  };
  featured: {
    label: string;
    selected: string;
    keepScrolling: string;
    allWork: string;
    allWorkCount: string;
    viewCase: string;
    of: string;
  };
  aboutTeaser: {
    label: string;
    titleA: string;
    accent: string;
    titleB: string;
    paragraphs: string[];
    link: string;
    stats: { n: number; suffix: string; l: string }[];
  };
  recognition: {
    label: string;
    sub: string;
    awards: { name: string; detail: string }[];
  };
  services: {
    label: string;
    title: string;
    items: {
      no: string;
      code: string;
      title: string;
      desc: string;
      chips: string[];
    }[];
  };
  footer: {
    label: string;
    talk: string;
    talkHover: string;
    emailLabel: string;
    email: string;
    briefCta: string;
    sitemap: string;
    elsewhere: string;
    status: string;
    statusValue: string;
    statusNote: string;
    backTop: string;
    bottomLeft: string;
    bottomMid: string;
    bottomRight: string;
  };
  work: {
    label: string;
    title: string;
    projects: {
      no: string;
      client: string;
      title: string;
      titleFa: string;
      titleA: string;
      titleB: string;
      category: string;
      year: string;
      result: string;
      brief: string;
      image: string;
      gallery?: string[];
      slug: string;
      services: string[];
      link: string;
      linkLabel: string;
      story: {
        challenge: { context: string; core: string };
        approach: { steps: { no: string; title: string; text: string }[] };
        result: string;
      };
    }[];
    ctaLabel: string;
    cta: string;
  };
  projectPage: {
    label: string;
    client: string;
    role: string;
    roleValue: string;
    services: string;
    year: string;
    briefLabel: string;
    problemLabel: string;
    approachLabel: string;
    resultLabel: string;
    stats: { v: string; l: string }[];
    next: string;
    allWork: string;
    backLabel: string;
  };
  aboutPage: {
    ahero: {
      label: string;
      titleA: string;
      accent: string;
      titleB: string;
      intro: string;
    };
    marquee: {
      a: { t: string; ghost?: boolean; orange?: boolean }[];
      b: { t: string; ghost?: boolean; orange?: boolean }[];
    };
    abio: {
      label: string;
      title: string;
      paragraphs: string[];
      dossier: { k: string; v: string }[];
    };
    principles: { label: string; title: string };
    stats: { n: number; suffix: string; l: string }[];
    acta: {
      label: string;
      talk: string;
      workBtn: string;
      workBtnCount: string;
      emailBtn: string;
    };
  };
  about: {
    label: string;
    titleA: string;
    accent: string;
    titleB: string;
    intro: string;
    strip1: string[];
    strip2: string[];
    storyLabel: string;
    storyTitle: string;
    body1: string;
    body2: string;
    pull: string;
    processLabel: string;
    processTitle: string;
    steps: { no: string; title: string; desc: string; duration: string }[];
  };
  contact: {
    label: string;
    titleA: string;
    accent: string;
    titleB: string;
    subtitle: string;
    emailLabel: string;
    email: string;
    copy: string;
    copied: string;
    status: string;
    statusValue: string;
    responseTime: string;
    quickTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel2: string;
    emailPlaceholder2: string;
    messageLabel: string;
    messagePlaceholder: string;
    required: string;
    invalidEmail: string;
    send: string;
    sending: string;
    orBrief: string;
    briefBtn: string;
    elsewhere: string;
  };
  errors: {
    notFoundCode: string;
    notFoundTitle: string;
    notFoundLine: string;
    homeBtn: string;
    startProjectBtn: string;
    errorCode: string;
    errorTitle: string;
    errorLine: string;
    retryBtn: string;
  };
  brief: {
    label: string;
    title: string;
    subtitle: string;
    steps: {
      contact: string;
      project: string;
      goal: string;
      budget: string;
      review: string;
    };
    fieldLabel: string;
    fieldRequired: string;
    fieldInvalid: string;
    next: string;
    back: string;
    submit: string;
    submitting: string;
    retry: string;
    mailtoFallback: string;
    newBrief: string;
    homeBtn: string;
    done: string;
    progress: string;
    successTitle: string;
    successBody: string;
    fields: {
      name: { label: string; placeholder: string };
      role: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      projectType: { label: string; options: string[] };
      projectName: { label: string; placeholder: string };
      status: { label: string; options: string[] };
      description: { label: string; placeholder: string };
      metric: { label: string; options: string[] };
      audience: { label: string; placeholder: string };
      competitors: { label: string; placeholder: string };
      mustSee: { label: string; placeholder: string };
      budget: { label: string; options: string[] };
      timeline: { label: string; options: string[] };
      references: { label: string; placeholder: string };
      currentSite: { label: string; placeholder: string };
      message: { label: string; placeholder: string };
    };
  };
};

// ─── Site copy — Persian only (fa_IR) ───────────────────────────────
// All visible UI text lives here in one static object, compiled into the
// static export at build time. Edit strings in this file and the site
// updates automatically. There is no backend/database for copy.
export const t: Dict = {
  cursor: {
    readCase: "بخوان",
    nextUp: "بعدی",
  },
  preloader: {
    label: "سایتیفای — فولیو ۱۴۰۵",
  },
  header: {
    menu: "منو",
    close: "بستن",
    home: "صفحهٔ اصلی سایتیفای",
  },
  menu: {
    title: "فهرست",
    items: [
      { no: "۰۱", label: "کارها", href: "/work/" },
      { no: "۰۲", label: "دربارهٔ ما", href: "/about/" },
      { no: "۰۳", label: "خدمات", href: "/#services" },
      { no: "۰۴", label: "تماس", href: "/contact/" },
    ],
    sayHi: "سلام کن",
    elsewhere: "جاهای دیگر",
    status: "وضعیت",
    statusValue: "پذیرش پروژه باز است",
    bottomLeft: "© ۱۴۰۵ سایتیفای",
    bottomRight: "طراحی وب — از ۱۴۰۱",
  },
  hero: {
    words1: ["سایتی", "می‌سازیم"],
    words2a: ["که", "عمداً"],
    words2b: ["شبیه"],
    accentWord: "هیچ",
    words3: ["سایتی", "نیست"],
    sub1: "استودیوی مستقل طراحی وب و برند",
    sub2: "لندینگ‌پیج‌هایی که قالب را پس می‌زنند",
    sub3: "تبدیل · برند · تجربه دیجیتال",
    scroll: "اسکرول",
    brand: "Siteify Studio",
    tagline: "لندینگ‌پیج اختصاصی",
    status: [
      "پذیرش پروژه باز است",
      "تا دو هفتهٔ دیگر جا داریم",
      "تهران · ریموت · از ۱۴۰۱",
    ],
  },
  manifesto: {
    label: "مانیفست",
    words: [
      "قالب",
      "آماده،",
      "پایانِ",
      "تمایز",
      "برند",
      "است.",
      "وقتی",
      "همه",
      "از",
      "یک",
      "اسـکلت",
      "مـشتـرک",
      "استفاده",
      "می‌کنند،",
      "نتیجه",
      "هم",
      "شـبیه",
      "هم",
      "می‌شود؛",
      "یک",
      "هـیرو،",
      "سه",
      "سـتون،",
      "چند",
      "گرادینت،",
      "و",
      "یـک",
      "کاروسـل",
      "از",
      "نظراتی",
      "کـه",
      "کمتر",
      "کسـی",
      "واقعاً",
      "می‌خواند.",
      "ما",
      "از",
      "دیدن",
      "این",
      "سایت‌ها",
      "خـسته",
      "شده‌ایم.",
      "احتمالاً",
      "مخاطب",
      "شـما",
      "هم",
      "همین‌طور.",
    ],
    accentWords: ["تمایز", "برند"],
  },
  featured: {
    label: "کارهای منتخب",
    selected: "۳ — منتخب",
    keepScrolling: "ادامه بده",
    allWork: "همهٔ کارها",
    allWorkCount: "۳",
    viewCase: "مشاهدهٔ پرونده",
    of: "/",
  },
  aboutTeaser: {
    label: "دربارهٔ ما",
    titleA: "طراحی، وقتی",
    accent: "کار جدی",
    titleB: "است.",
    paragraphs: [
      "سایتیفای برای کسانی ساخته شده که برای جزئیات اهمیت قائل‌اند.",
      "ما لندینگ‌پیج‌هایی می‌سازیم که مثل یک بیانیه حرف می‌زنند، مثل یک فیلم حرکت می‌کنند و مثل یک محصول خوب، کاربر را به اقدام ترغیب می‌کند.",
      "بیشتر پروژه‌های ما برای تیم‌هایی هستند که اشتباه کردن برایشان هزینه دارد؛ فین‌تک‌هایی که تازه شروع کرده‌اند، تیم‌های محصولی که برای لانچ فقط چند هفته فرصت دارند، و برندهایی که دیگر نمی‌خواهند شبیه بقیه به نظر برسند.",
      "اما همهٔ این پروژه‌ها در یک نقطه به هم می‌رسند:",
      "جایی که یک رابط کاربری دیگر فقط «نرم‌افزار» نیست؛ بلکه بخشی از تجربه‌ای است که کاربر با برند شما دارد.",
      "و پشت هر صفحه، ما همچنان در حال فکر کردن به طراحی هستیم.",
      "از تیتراژ فیلم‌ها برای پیدا کردن ایده‌های موشن الهام می‌گیریم، گریدها و تایپوگرافی‌های مختلف را بررسی می‌کنیم و گاهی فقط برای لذت خودمان چیزی می‌سازیم.",
      "برای ما، طراحی فقط یک شغل نیست.",
      "شیوه‌ای است که دنیا را می‌بینیم.",
    ],
    link: "بیشتر دربارهٔ ما",
    stats: [
      { n: 15, suffix: "+", l: "پروژهٔ تحویل‌شده" },
      { n: 312, suffix: "٪+", l: "میانگین رشد تبدیل" },
      { n: 14, suffix: "", l: "روز تا لانچ" },
    ],
  },
  recognition: {
    label: "افتخارات",
    sub: "ایران و بین‌الملل",
    awards: [
      { name: "وب‌سایت سال", detail: "صنعت دیجیتال — ۱۴۰۴" },
      { name: "لندینگ پیج برتر", detail: "جشنوارهٔ وب ایران — ۱۴۰۴" },
      { name: "سیلیور، تجربهٔ کاربری", detail: "ایندکس بین‌المللی طراحی" },
      { name: "موشن انفرادی", detail: "افتخارات موشن ویدیو" },
    ],
  },
  services: {
    label: "خدمات",
    title: "سه کار. یک وسواس.",
    items: [
      {
        no: "۰۱",
        code: "LP-01",
        title: "لندینگ پیج‌های تخصصی",
        desc: "سایت‌های تک‌صفحه‌ای که برای یک مأموریت ساخته شده‌اند: تبدیلِ بازدیدکنندهٔ خاص به اقدامِ خاص. کپی، طراحی، بیلد — زیر یک سقف.",
        chips: ["استراتژی تبدیل", "کپی نهایی", "طراحی", "بیلد و دیپلوی"],
      },
      {
        no: "۰۲",
        code: "BS-02",
        title: "سیستم‌های برند",
        desc: "هویتی که در ۴۰ نقطهٔ تماس از پا درنمی‌آید. لوگو، تایپ، رنگ، موشن و قواعدی که همه را سر پا نگه می‌دارد.",
        chips: ["لوگو و نشان", "تایپ و رنگ", "گایدلاین", "کیت موشن"],
      },
      {
        no: "۰۳",
        code: "CD-03",
        title: "مدیریت خلاقانه",
        desc: "مطمئن نیستی چه می‌خواهی؟ با هم کشف می‌کنیم. ورک‌شاپ، اسپرینت و یک نظر صادقانه: اگر نساختنش به‌صرفه‌تر است، همان را می‌گوییم.",
        chips: ["ورک‌شاپ", "اسپرینت", "بازنگری", "نظر صادقانه"],
      },
    ],
  },
  footer: {
    label: "کاری جدی داری؟",
    talk: "بریم صحبت کنیم؟",
    talkHover: "بله بزن بریم",
    emailLabel: "ایمیل",
    email: "hello@siteify.ir",
    briefCta: "بریف بفرست",
    sitemap: "نقشهٔ سایت",
    elsewhere: "جاهای دیگر",
    status: "وضعیت",
    statusValue: "پذیرش پروژه باز است",
    statusNote: "پاسخ‌گویی کمتر از ۲۴ ساعت",
    backTop: "بالا",
    bottomLeft: "© ۱۴۰۵ سایتیفای",
    bottomMid: "Siteify Studio",
    bottomRight: "برای ساختنِ تفاوت",
  },
  work: {
    label: "همهٔ کارها",
    title: "هرچه تا امروز ساخته‌ایم.",
    projects: [
     {
        no: "۰۱",
        client: "ادزیفای، پلتفرم هوشمند اتصال کریتور و برند",
        title: "Adsify",
        titleFa: "ادزیفای",
        titleA: "Ads",
        titleB: "ify",
        category: "پلتفرم هوشمند مچ‌میکر + برند",
        year: "۱۴۰۴",
        result: "٪۴۱۸+ ساین‌آپ ترکیبی و ۳ برابر افزایش نرخ مچ موفق",
        brief: "«طراحی دوبارهٔ تجربهٔ یک مچ‌میکر هوش مصنوعی که کریتورها و برندها را بر اساس داده واقعی به هم میرساند — نه شانس. نتیجه: قانع کردن هر دو طرف در همان ۵ ثانیه اول.»",
        image: "/work/adsify-preview.webp",
        gallery: [
          "/work/adsify/adsify-1.webp",
          "/work/adsify/adsify-2.webp",
          "/work/adsify/adsify-3.webp",
          "/work/adsify/adsify-4.webp",
          "/work/adsify/adsify-6.webp",
        ],
        slug: "adsify",
        services: ["استراتژی تبدیل", "کپی نهایی", "طراحی", "بیلد و دیپلوی"],
        link: "https://adsify.com",
        linkLabel: "مشاهدهٔ لایو",
        story: {
          challenge: {
            context:
              "پلتفرم‌های اینفلوئنسر مارکتینگ همه یک مشکل دارند: بی‌اعتمادی دو-طرفه. برندها می‌ترسند کریتور فیک یا بی‌کیفیت بگیرند؛ کریتورها می‌ترسند برند بدقول یا کم‌بودجه باشد.",
            core:
              "بازار پر از آژانس‌های سنتی است که با «لیست قیمت» کار می‌کنند، نه با داده. صفحه‌ای که باید هر دو طرف را همزمان قانع کند، نمی‌تواند به یک زبان حرف بزند.",
          },
          approach: {
            steps: [
              {
                no: "۰۱",
                title: "پیش‌نمایش زندهٔ هوش مصنوعی",
                text: "برند نام یا حوزه‌اش را تایپ می‌کند و در کمتر از ۳ ثانیه ۱۰ کریتور منطبق با نرخ تعامل واقعی، دموگرافیک دقیق مخاطب و تخمین ROI کمپین را می‌بیند.",
              },
              {
                no: "۰۲",
                title: "کپی حول سؤال درست",
                text: "به‌جای «چرا ما؟»، کپی حول «چرا این کریتور؟» چرخید. اعتماد با نمایش داده ساخته شد، نه با ادعای الگوریتم.",
              },
            ],
          },
          result:
            "٪۴۱۸+ ساین‌آپ ترکیبی (کریتور + برند) در ۳۰ روز. نرخ مچ موفق سه برابر شد و زمان چرخهٔ بستن قرارداد از ۲۱ روز به ۴ روز رسید. این صفحه هنوز پرچم‌دار پیچ سرمایه‌گذار است.",
        },
      },
      {
        no: "۰۲",
        client: "مبناسازان، شرکت مهندسی معماری",
        title: "Mabnasazan",
        titleFa: "مبناسازان",
        titleA: "Mabna",
        titleB: "sazan",
        category: "سایت شرکتی و پورتفولیو معماری",
        year: "۱۴۰۴",
        result: "۳ برابر افزایش تماس‌های پروژه و ۸۵٪ رشد ترافیک ارگانیک",
        brief: "طراحی سایت شرکتی که باید اعتماد کارفرماهای بزرگ را جلب می‌کرد — نمایش کیفیت ساخت، تخصص فنی و پرستیژ معماری به‌جای شعار و رزومه‌های خشک.",
        image: "/work/mabnasazan-preview.webp",
        gallery: [
          "/work/mabnasazan/mabnasazan-1.webp",
          "/work/mabnasazan/mabnasazan-2.webp",
          "/work/mabnasazan/mabnasazan-3.webp",
        ],
        slug: "mabnasazan",
        services: ["استراتژی برند", "طراحی", "تولید محتوا و عکاسی معماری", "بیلد و دیپلوی"],
        link: "https://mabnasazan.ir",
        linkLabel: "مشاهدهٔ لایو",
        story: {
          challenge: {
            context:
              "شرکت مهندسی معماری با پروژه‌های شاخص، ولی سایتی که نتواند عظمت و کیفیت کار را منتقل کند.",
            core:
              "بیشتر سایت‌های معماری پر از رزومه‌های خشک و عکس‌های کوچک‌اند؛ هیچ‌کس نساخته بود صفحه‌ای که حس حضور در پروژه را به بازدیدکننده بدهد.",
          },
          approach: {
            steps: [
              {
                no: "۰۱",
                title: "موزهٔ معماری دیجیتال",
                text: "تصاویر تمام‌صفحه از پروژه‌ها، تورهای تعاملی سه‌بعدی، جزئیات فنی و متریال‌ها — تا حس حضور در فضا منتقل شود.",
              },
              {
                no: "۰۲",
                title: "پروژه، نه رزومه",
                text: "هر پروژه به‌جای یک خط، یک داستان کامل شد. کپی مثل مجلهٔ معماری، نه بروشور شرکتی. اعتماد با نمایش جزئیات ساخته شد، نه با ادعا.",
              },
            ],
          },
          result:
            "۳ برابر افزایش تماس‌های پروژه‌های بزرگ در سه ماه اول. ۸۵٪ رشد ترافیک ارگانیک از جستجوی کلمات کلیدی تخصصی معماری. میانگین زمان ماندگاری در صفحه پروژه‌ها، ۶ دقیقه.",
        },
      },
      {
        no: "۰۳",
        client: "پالادیوم، پوشاک مردانه و زنانه",
        title: "Paladium",
        titleFa: "پالادیوم",
        titleA: "Pala",
        titleB: "dium",
        category: "فروشگاه پوشاک کامل",
        year: "۱۴۰۳",
        result: "۲.۵ برابر ROAS و ۴۰٪ افزایش سبد خرید",
        brief: "لندینگ و سیستم موشن برای برند پوشاک کامل در بازاری اشباع — اعتماد با نمایش کیفیت و سبک زندگی ساخته می‌شد، نه با تخفیف.",
        image: "/work/paladium-preview.webp",
        gallery: [
          "/work/paladium/paladium-1.webp",
          "/work/paladium/paladium-2.webp",
          "/work/paladium/paladium-3.webp",
          "/work/paladium/paladium-4.webp",
          "/work/paladium/paladium-5.webp",
        ],
        slug: "paladium",
        services: ["سیستم برند", "طراحی", "موشن"],
        link: "https://paladium.com",
        linkLabel: "مشاهدهٔ لایو",
        story: {
          challenge: {
            context:
              "برند پوشاک در بازاری که همه شبیه هم به نظر می‌رسند و همه روی تخفیف و فروش فریاد می‌زنند.",
            core:
              "هیچ‌کس نساخته بود صفحه‌ای که لباس را به‌عنوان بخشی از سبک زندگی و هویت نشان دهد، نه صرفاً یک کالا.",
          },
          approach: {
            steps: [
              {
                no: "۰۱",
                title: "سیستم موشن مد",
                text: "حرکت پارچه‌ها، تغییر ست‌ها، ریتم کالکشن‌ها — موشن ابزار روایت شد، نه تزئین.",
              },
              {
                no: "۰۲",
                title: "سبک زندگی، نه کاتالوگ",
                text: "به‌جای عکس‌های استاتیک و بروشور فروش، ویدئوهای سبک زندگی و لوک‌بوک تعاملی. برند را با حس و حال ساختیم، نه با شعار و تخفیف.",
              },
            ],
          },
          result:
            "۲.۵ برابر ROAS روی ترافیک سرد. افزایش ۴۰ درصدی میانگین سبد خرید و دو برابر شدن زمان ماندگاری در صفحه.",
        },
      },
      {
        no: "۰۴",
        client: "الارز، فروشگاه تخصصی لباس زیر",
        title: "Elaroze",
        titleFa: "الارز",
        titleA: "Ela",
        titleB: "roze",
        category: "فروشگاه لباس زیر",
        year: "۱۴۰۳",
        result: "کاهش ۶۰٪ نرخ مرجوعی و افزایش ۳۵٪ فروش در ماه اول",
        brief: "طراحی تجربه‌ای لوکس، راحت و مطمئن برای خرید آنلاین لباس زیر — با تمرکز بر راهنمای سایز دقیق، حفظ حریم خصوصی و حس خوب خرید.",
        image: "/work/elaroze-preview.webp",
        gallery: ["/work/elaroze/elaroze-1.webp", "/work/elaroze/elaroze-2.webp"],
        slug: "elaroze",
        services: ["استراتژی تجربه کاربری", "تولید محتوا و کپی‌رایتینگ", "طراحی رابط کاربری", "توسعه فروشگاه"],
        link: "https://elaroze.ir",
        linkLabel: "مشاهدهٔ لایو",
        story: {
          challenge: {
            context:
              "خرید آنلاین لباس زیر همواره با دو چالش بزرگ همراه است: اطمینان از انتخاب سایز دقیق و حفظ حس حریم خصوصی و لوکس بودن تجربهٔ خرید.",
            core:
              "مخاطب ما زنی بود که به دنبال کیفیت، راحتی و خریدی بدون دغدغه و استرس می‌گشت — ترس از خرید اشتباه، بزرگ‌ترین مانع تبدیل بود.",
          },
          approach: {
            steps: [
              {
                no: "۰۱",
                title: "گالری مینیمال",
                text: "به‌جای فروشگاه شلوغ، گالری دلنشین با نمایش باکیفیت جنس پارچه و تأکید بر راهنمای سایز تعاملی.",
              },
              {
                no: "۰۲",
                title: "دستیار سایز",
                text: "قهرمان صفحه، یک دستیار هوشمند پیشنهاد سایز بود که ترس از خرید اشتباه را کاملاً از بین می‌برد.",
              },
            ],
          },
          result:
            "کاهش ۶۰ درصدی نرخ مرجوعی به دلیل انتخاب سایز دقیق‌تر و افزایش ۳۵ درصدی فروش در ماه اول راه‌اندازی. خلق تجربه‌ای که بازدیدکننده را به یک مشتری وفادار تبدیل کرد.",
        },
      }
    ],
    ctaLabel: "پروژه داری؟",
    cta: "حرف بزن",
  },
  projectPage: {
    label: "پرونده",
    client: "مشتری",
    role: "نقش",
    roleValue: "استودیوی طراحی مستقل",
    services: "خدمات",
    year: "سال",
    briefLabel: "خلاصه",
    problemLabel: "چالش",
    approachLabel: "رویکرد",
    resultLabel: "نتیجه",
    stats: [
      { v: "۱۴", l: "روز، از کیک‌آف تا لانچ" },
      { v: "۱", l: "صفحه، یک مأموریت" },
    ],
    next: "پروژهٔ بعدی",
    allWork: "همهٔ کارها",
    backLabel: "همهٔ کارها",
  },
  aboutPage: {
    ahero: {
      label: "دربارهٔ ما",
      titleA: "طراحی،",
      accent: "نه‌گفتن",
      titleB: "به راحتی است.",
      intro:
        "هر برندی می‌تواند یک قالب آماده بخرد؛ ما کسی هستیم که به‌جایش فکر می‌کند. برای مشتری‌هایی کار می‌کنیم که «مثل بقیه بودن» برایشان یک شکست است — استارتاپ‌ها، فین‌تک‌ها، برندهایی که ددلاین دارند و بهانه ندارند. باوری که این سال‌ها ثابت مانده: رابطِ خوب باید آدم را تکان بدهد، نه فقط راضی‌اش کند.",
    },
    marquee: {
      a: [
        { t: "طراحی وب" },
        { t: "هویت برند", ghost: true },
        { t: "موشن و تایپ", orange: true },
        { t: "لندینگ پیج", ghost: true },
        { t: "·", ghost: true },
      ],
      b: [
        { t: "ضدِ قالب", ghost: true },
        { t: "جزئیات محور" },
        { t: "پاسخ سریع", orange: true },
        { t: "تهران", ghost: true },
        { t: "·", ghost: true },
      ],
    },
    abio: {
      label: "قصهٔ ما",
      title: "کارِ جدی، جدی گرفته می‌شود.",
      paragraphs: [
        "بیش از چهار سال است که برای جاهایی طراحی می‌کنیم که جزئیات واقعاً مهم است — استارتاپ‌های مرحلهٔ سید، مؤسسه‌های پژوهشی، شرکت‌هایی که پول جدی را جابه‌جا می‌کنند. این به ما یاد داده کارِ جسور و مدرن را طوری بسازیم که از اتاقی پر از آدمِ نیازمندِ قانع‌شدن هم سالم بیرون بیاید.",
        "چیزی که واقعاً می‌فروشیم صفحه نیست؛ فکرِ پشت آن است: فهمیدنِ مسئلهٔ واقعی، طراحیِ چیزی که در دنیای واقعی دوام بیاورد، و استفاده از موشن برای واضح‌تر کردن — نه فقط پر زرق‌وبرق‌تر کردن.",
        "و راستش، کمی وسواسی هستیم. ابزارهای جدید، ریزترین‌های CSS، حسِ یک انیمیشن خوب. بیرون از ساعت کار، معمولاً توی یک پروژهٔ جانبی هستیم یا داریم تایپ یک سردر مغازه را قضاوت می‌کنیم. طراحی چطور مغز ما کار می‌کند.",
      ],
      dossier: [
        { k: "پایگاه", v: "'رشت،' ایران" },
        { k: "تجربه", v: "۴+ سال" },
        { k: "تمرکز", v: "لندینگ · هویت · موشن" },
        { k: "حوزه‌ها", v: "فین‌تک · SaaS · برند" },
        { k: "وضعیت", v: "دو پروژه در ماه می‌پذیریم" },
        { k: "شکایت تایپ", v: "روزانه" },
      ],
    },
    principles: {
      label: "اصول",
      title: "به طراحی این‌طور فکر می‌کنیم.",
    },
    stats: [
      { n: 4, suffix: "+", l: "سال طراحی" },
      { n: 15, suffix: "+", l: "پروژهٔ تحویل‌شده" },
      { n: 100, suffix: "", l: "امتیاز Core Web Vitals" },
    ],
    acta: {
      label: "خوشت آمد؟",
      talk: "بزن بریم صحبت کنیم",
      workBtn: "کارها را ببین",
      workBtnCount: "۰۴",
      emailBtn: "hello@siteify.ir",
    },
  },
  about: {
    label: "دربارهٔ ما",
    titleA: "طراحی،",
    accent: "لنز",
    titleB: "نگاه ماست.",
    intro:
      "از ۱۴۰۳ داریم طراحی می‌کنیم و یک باور همیشه همراهمان بوده: رابط خوب باید آدم‌ها را تکان بدهد، نه اینکه فقط به چشم بیاید. ما مستقلیم، کوچکیم و عمداً همین‌طور می‌مانیم.",
    strip1: ["ضدِ قالب", "سیستم‌ها", "موشن", "تایپ", "جزئیات"],
    strip2: ["تهران", "رشت", "ریموت", "از ۱۴۰۱", "ماهی دو پروژه"],
    storyLabel: "داستان",
    storyTitle: "کارِ جدی، جدی گرفته می‌شود.",
    body1: "سایتیفای برای کسی ساخته شد که واقعاً اهمیت می‌دهد. دیده‌ایم که یک لندینگ پیجِ درست چطور میتواند سرنوشت یک مرحلهٔ سید، یک لانچ محصول یا یک کمپین را عوض کند — و دیده‌ایم که قالب آماده چطور هیچ‌کدام از اینها را نمیکند.",
    body2: "کار ما فقط صفحه نیست؛ فکرِ پشت صفحه است. قبل از اولین پیکسل، میدانیم صفحه برای کیست، چه کاری باید بکند و چرا کسی باید به آن اعتماد کند. بعد با وسواس میسازیمش: کپی، تایپ، موشن و کد — همه زیر یک سقف، بدون واسطه.",
    pull: "اگر هوش مصنوعی در ۳۰ ثانیه بتواند بسازدش، ما نساخته‌ایمش.",
    processLabel: "مسیر",
    processTitle: "۱۴ روز، از کیک‌آف تا لانچ.",
    steps: [
      {
        no: "PR-01",
        title: "کشف",
        desc: "۹۰ دقیقهٔ عمیق. پوزیشنینگ واقعی، مشتری واقعی، همان یک متریکی که واقعاً مهم است. بدون پرسشنامه‌های بیکار.",
        duration: "روز ۱",
      },
      {
        no: "PR-02",
        title: "معماری",
        desc: "۴۸ ساعت بعد، بلوپرینت کامل محتوا و تعامل: کپی بخش‌به‌بخش، منطق چیدمان، پلن موشن. قبل از اولین پیکسل، تأیید می‌گیری.",
        duration: "روز ۲–۳",
      },
      {
        no: "PR-03",
        title: "ترکیب",
        desc: "طراحی و بیلد با هم جلو می‌روند. در مرورگر طراحی می‌کنیم — تایپ واقعی، کامپوننت واقعی، موشن واقعی. هیچ موکاپی که دربارهٔ «حس» دروغ بگوید.",
        duration: "روز ۴–۱۱",
      },
      {
        no: "PR-04",
        title: "لانچ",
        desc: "دیپلوی روی کلودفلر، آنالیتیکس وصل، کلیدها تحویل. ۱۴ روز برای اصلاحات پس از لانچ در دسترسیم؛ بعد مودبانه کنار می‌رویم.",
        duration: "روز ۱۲–۱۴",
      },
    ],
  },
  contact: {
    label: "تماس",
    titleA: "بزن بریم",
    accent: "صحبت",
    titleB: "کنیم.",
    subtitle:
      "ماهی فقط دو پروژه قبول می‌کنیم، ولی همیشه حرف می‌زنیم. بنویس؛ تا ۴۸ ساعت جوابت را می‌دهیم.",
    emailLabel: "ایمیل مستقیم",
    email: "hello@siteify.ir",
    copy: "کپی",
    copied: "کپی شد",
    status: "وضعیت",
    statusValue: "پذیرش پروژه باز است",
    responseTime: "پاسخ تا ۴۸ ساعت",
    quickTitle: "یک پیام سریع",
    nameLabel: "اسم",
    namePlaceholder: "تو را چه صدا کنیم؟",
    emailLabel2: "ایمیل",
    emailPlaceholder2: "جواب کجا برود؟",
    messageLabel: "پیام",
    messagePlaceholder: "چه خبر؟ چه می‌سازی؟ چه کمکی از ما برمی‌آید؟",
    required: "وارد کردن این فیلد لازم است",
    invalidEmail: "این ایمیل درست نیست",
    send: "ارسال پیام",
    sending: "در حال آماده‌سازی...",
    orBrief: "یا پروژه‌ات کامل است؟",
    briefBtn: "بریف کامل بفرست",
    elsewhere: "جاهای دیگر",
  },
  errors: {
    notFoundCode: "۴۰۴",
    notFoundTitle: "صفحه‌ای که دنبالش بودی، اینجا نیست.",
    notFoundLine:
      "یا آدرس را اشتباه تایپ کرده‌ای، یا آن صفحه هرگز وجود نداشته — مثل قالب‌ها.",
    homeBtn: "برگرد به خانه",
    startProjectBtn: "شروع پروژه",
    errorCode: "۵۰۰",
    errorTitle: "یک‌جایی از خط افتاد.",
    errorLine:
      "تقصیر خودمان است، نه تو. یک بار دیگر امتحان کن؛ اگر باز هم خطا بود، بنویس.",
    retryBtn: "دوباره تلاش کن",
  },
  brief: {
    label: "بریف",
    title: "بگو چی می‌سازی؟",
    subtitle:
      "۵ مرحله، ۵ دقیقه. هرچه دقیق‌تر بگویی، جواب بهتری می‌گیری. بریفت را می‌توانی وسط راه رها کنی؛ ما نگهش می‌داریم.",
    steps: {
      contact: "تماس",
      project: "پروژه",
      goal: "هدف",
      budget: "بودجه و زمان",
      review: "مرور",
    },
    fieldLabel: "این را دقیق بگو",
    fieldRequired: "وارد کردن این فیلد لازم است",
    fieldInvalid: "این ورودی درست نیست",
    next: "ادامه",
    back: "برگشت",
    submit: "ارسال بریف",
    submitting: "در حال ارسال...",
    retry: "دوباره تلاش کن",
    mailtoFallback: "یا مستقیم به ایمیل بفرست",
    newBrief: "بریف تازه",
    homeBtn: "برگرد به خانه",
    done: "ارسال شد",
    progress: "مرحله",
    successTitle: "بریفت رسید.",
    successBody: "تا ۴۸ ساعت آینده جواب می‌دیم. اگر عجله داری، ایمیل بفرست.",
    fields: {
      name: {
        label: "اسم",
        placeholder: "اسم تو چیست؟",
      },
      role: {
        label: "نقش / شرکت",
        placeholder: "مثلاً فاوندر، CEO، CMO — کجا کار می‌کنی؟",
      },
      email: {
        label: "ایمیل",
        placeholder: "به کدام ایمیل جواب بدهیم؟",
      },
      projectType: {
        label: "چه چیزی می‌خواهی بسازیم؟",
        options: ["لندینگ پیج تخصصی", "سیستم برند", "مدیریت خلاقانه"],
      },
      projectName: {
        label: "اسم پروژه / محصول",
        placeholder: "اسمش چیست؟",
      },
      status: {
        label: "کجای راه است؟",
        options: ["فقط یک ایده است", "در حال ساخت است", "زنده و فعال است"],
      },
      description: {
        label: "توضیح کوتاه",
        placeholder: "در یکی دو جمله بگو چه چیزی می‌سازی و برای چه کسی.",
      },
      metric: {
        label: "مهم‌ترین متریک موفقیت",
        options: ["ساین‌آپ / ثبت‌نام", "فروش / سفارش", "کیفیت لید", "برندینگ و اعتبار"],
      },
      audience: {
        label: "مخاطب هدف",
        placeholder: "چه کسی باید این را ببیند و تحت تأثیر قرار بگیرد؟",
      },
      competitors: {
        label: "رقبا و پوزیشنینگ",
        placeholder: "رقبای تو چه کسانی‌اند؟ چه چیزشان را دوست داری و چه چیز را نه؟",
      },
      mustSee: {
        label: "سه چیزی که حتماً باید دیده شود",
        placeholder: "مثلاً: عدد فروش، لوگو، ویدیوی محصول — جدا با ویرگول.",
      },
      budget: {
        label: "محدوده بودجه",
        options: ["زیر ۵ میلیون تومان", "۵ تا ۱۰ میلیون", "۱۰ تا ۲۰ میلیون", "بالای ۲۰ میلیون"],
      },
      timeline: {
        label: "تایم‌لاین",
        options: ["عجله دارم (کمتر از ۲ هفته)", "متعادل (۲ تا ۴ هفته)", "برنامه‌ریزی‌شده (۱ تا ۳ ماه)", "دقیق ندارم"],
      },
      references: {
        label: "رفرنس سلیقه",
        placeholder: "لینک سایت‌هایی که حسشان را دوست داری — چند تا از همه‌جا.",
      },
      currentSite: {
        label: "سایت فعلی",
        placeholder: "اگر سایت یا صفحه‌ای الان داری، لینکش را بده.",
      },
      message: {
        label: "چیز دیگری هست؟",
        placeholder: "هر چیزی که لازم می‌دانی بدانیم — آزاد بنویس.",
      },
    },
  },
};
