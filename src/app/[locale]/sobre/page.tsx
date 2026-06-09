"use client";

import { use, useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { getLocale } from "@/lib/get-locale";

type LocalizedAboutPageProps = {
  params: Promise<{ locale: string }>;
};

type AboutPageCopy = {
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroText: string;
  heroButton: string;
  storyTitle: string;
  storySubtitle: string;
  storyText: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  whatsappMessage: string;
};

type TimelineItem = {
  year: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

type PurposeItem = {
  label: string;
  title: string;
  text: string;
  icon: string;
};

type PurposeCopy = {
  sectionTitleLine1: string;
  sectionTitleLine2: string;
  intro: string;
  items: PurposeItem[];
};

const aboutCopies: Record<"pt-BR" | "en" | "ar", AboutPageCopy> = {
  "pt-BR": {
    heroTitleLine1: "Beleza brasileira",
    heroTitleLine2: "com visão global.",
    heroText:
      "Uma marca criada para profissionais, salões e parceiros que acreditam em performance, cuidado e expansão no mercado da beleza.",
    heroButton: "Fale com a AMH",
    storyTitle: "Nossa história",
    storySubtitle:
      "Uma marca brasileira feita para transformar salões, carreiras e experiências de cuidado capilar.",
    storyText:
      "A AMH nasceu com olhar profissional e evoluiu conectando tecnologia, tratamento, acabamento premium e oportunidade comercial. Ao longo dos anos, fortaleceu sua presença em salões, ampliou linhas de produtos e passou a construir caminhos para representantes e parceiros no Brasil e em novos mercados.",
    ctaTitle: "Quer levar a AMH para o seu salão ou região?",
    ctaText:
      "Fale com a equipe American Magic Hair e conheça as possibilidades para salões, consultores e representantes comerciais.",
    ctaButton: "Falar com a AMH",
    whatsappMessage:
      "Olá, vim do site e gostaria de saber mais sobre a história e as oportunidades da AMH.",
  },
  en: {
    heroTitleLine1: "Brazilian beauty",
    heroTitleLine2: "with a global vision.",
    heroText:
      "A brand created for professionals, salons and partners who believe in performance, care and expansion in the beauty market.",
    heroButton: "Talk to AMH",
    storyTitle: "Our history",
    storySubtitle:
      "A Brazilian brand created to transform salons, careers and hair care experiences.",
    storyText:
      "AMH was born with a professional mindset and evolved by connecting technology, treatment, premium finishing and commercial opportunity. Over the years, the brand strengthened its presence in salons, expanded product lines and built paths for representatives and partners in Brazil and new markets.",
    ctaTitle: "Do you want to bring AMH to your salon or region?",
    ctaText:
      "Talk to the American Magic Hair team and discover possibilities for salons, consultants and commercial representatives.",
    ctaButton: "Talk to AMH",
    whatsappMessage:
      "Hello, I came from the website and would like to know more about AMH history and opportunities.",
  },
  ar: {
    heroTitleLine1: "جمال برازيلي",
    heroTitleLine2: "برؤية عالمية.",
    heroText:
      "علامة صُممت للمتخصصين والصالونات والشركاء الذين يؤمنون بالأداء والعناية والتوسع في سوق الجمال.",
    heroButton: "تواصل مع AMH",
    storyTitle: "قصتنا",
    storySubtitle:
      "علامة برازيلية صُممت لتحويل الصالونات والمسارات المهنية وتجارب العناية بالشعر.",
    storyText:
      "وُلدت AMH برؤية احترافية وتطورت من خلال الجمع بين التقنية والعلاج واللمسة النهائية المميزة والفرص التجارية. ومع مرور السنوات، عززت حضورها في الصالونات ووسعت خطوط منتجاتها وبدأت في بناء مسارات للممثلين والشركاء في البرازيل وأسواق جديدة.",
    ctaTitle: "هل تريد إدخال AMH إلى صالونك أو منطقتك؟",
    ctaText:
      "تواصل مع فريق American Magic Hair واكتشف إمكانيات الصالونات والمستشارين والممثلين التجاريين.",
    ctaButton: "تواصل مع AMH",
    whatsappMessage:
      "مرحباً، جئت من الموقع وأرغب في معرفة المزيد عن قصة AMH وفرصها.",
  },
};

const timelineCopies: Record<"pt-BR" | "en" | "ar", TimelineItem[]> = {
  "pt-BR": [
    {
      year: "2012",
      title: "Origem brasileira",
      text: "A American Magic Hair inicia sua trajetória no Brasil com foco no mercado capilar profissional. Desde o começo, a proposta foi desenvolver produtos capazes de entregar resultado técnico, confiança para o salão e uma experiência de beleza mais sofisticada.",
      image: "/2012.jpg",
      alt: "Início da American Magic Hair em 2012",
    },
    {
      year: "2015",
      title: "Presença nos salões",
      text: "A marca fortalece sua relação com profissionais da beleza, ampliando sua presença em salões e criando soluções voltadas para performance, tratamento e acabamento. A AMH passa a ser reconhecida por unir cuidado capilar e resultado profissional.",
      image: "/2015.jpg",
      alt: "American Magic Hair nos salões em 2015",
    },
    {
      year: "2020",
      title: "Linhas profissionais e home care",
      text: "Com a evolução do mercado, a AMH amplia seu olhar para a rotina completa dos fios. Além dos protocolos profissionais, a marca fortalece linhas de manutenção e cuidados para que o resultado conquistado no salão continue em casa.",
      image: "/2020.jpg",
      alt: "Linhas profissionais e home care da AMH em 2020",
    },
    {
      year: "2023",
      title: "Expansão e novos mercados",
      text: "A AMH avança para uma fase mais conectada ao crescimento comercial, à representação e à expansão. A marca passa a olhar para mercados estratégicos e fortalece sua identidade como uma empresa brasileira com potencial internacional.",
      image: "/2023.jpg",
      alt: "Expansão da American Magic Hair em 2023",
    },
    {
      year: "2026",
      title: "Visão internacional",
      text: "Com presença, relacionamento e oportunidades em desenvolvimento fora do Brasil, a AMH projeta uma nova etapa de crescimento. A marca segue levando a força da beleza brasileira para salões, representantes e parceiros no Brasil e no mundo.",
      image: "/2026.jpg",
      alt: "Visão internacional da American Magic Hair em 2026",
    },
  ],
  en: [
    {
      year: "2012",
      title: "Brazilian origin",
      text: "American Magic Hair begins its journey in Brazil with a focus on the professional hair market. From the beginning, the goal was to develop products capable of delivering technical results, salon confidence and a more sophisticated beauty experience.",
      image: "/2012.jpg",
      alt: "American Magic Hair beginning in 2012",
    },
    {
      year: "2015",
      title: "Salon presence",
      text: "The brand strengthens its relationship with beauty professionals, expanding its presence in salons and creating solutions focused on performance, treatment and finishing. AMH becomes recognized for connecting hair care with professional results.",
      image: "/2015.jpg",
      alt: "American Magic Hair in salons in 2015",
    },
    {
      year: "2020",
      title: "Professional and home care lines",
      text: "As the market evolves, AMH expands its vision to the complete hair care routine. In addition to professional protocols, the brand strengthens maintenance and care lines so salon results continue at home.",
      image: "/2020.jpg",
      alt: "AMH professional and home care lines in 2020",
    },
    {
      year: "2023",
      title: "Expansion and new markets",
      text: "AMH moves into a stage more connected to commercial growth, representation and expansion. The brand begins looking at strategic markets and strengthens its identity as a Brazilian company with international potential.",
      image: "/2023.jpg",
      alt: "American Magic Hair expansion in 2023",
    },
    {
      year: "2026",
      title: "International vision",
      text: "With presence, relationships and opportunities developing beyond Brazil, AMH projects a new stage of growth. The brand continues bringing the strength of Brazilian beauty to salons, representatives and partners in Brazil and worldwide.",
      image: "/2026.jpg",
      alt: "American Magic Hair international vision in 2026",
    },
  ],
  ar: [
    {
      year: "2012",
      title: "أصل برازيلي",
      text: "بدأت American Magic Hair رحلتها في البرازيل مع تركيز على سوق الشعر الاحترافي. ومنذ البداية، كان الهدف تطوير منتجات تقدم نتيجة تقنية وثقة للصالون وتجربة جمال أكثر تميزاً.",
      image: "/2012.jpg",
      alt: "بداية American Magic Hair عام 2012",
    },
    {
      year: "2015",
      title: "حضور في الصالونات",
      text: "عززت العلامة علاقتها بمحترفي الجمال ووسعت حضورها في الصالونات، مع حلول تركز على الأداء والعلاج واللمسة النهائية. أصبحت AMH معروفة بربط العناية بالشعر بالنتائج الاحترافية.",
      image: "/2015.jpg",
      alt: "American Magic Hair في الصالونات عام 2015",
    },
    {
      year: "2020",
      title: "خطوط احترافية ومنزلية",
      text: "مع تطور السوق، وسعت AMH رؤيتها لتشمل روتين العناية الكامل بالشعر. وبجانب البروتوكولات الاحترافية، عززت العلامة خطوط الصيانة والعناية للحفاظ على نتائج الصالون في المنزل.",
      image: "/2020.jpg",
      alt: "خطوط AMH الاحترافية والمنزلية عام 2020",
    },
    {
      year: "2023",
      title: "توسع وأسواق جديدة",
      text: "دخلت AMH مرحلة أكثر ارتباطاً بالنمو التجاري والتمثيل والتوسع. بدأت العلامة تنظر إلى أسواق استراتيجية وتعزز هويتها كشركة برازيلية ذات إمكانات دولية.",
      image: "/2023.jpg",
      alt: "توسع American Magic Hair عام 2023",
    },
    {
      year: "2026",
      title: "رؤية دولية",
      text: "مع تطور الحضور والعلاقات والفرص خارج البرازيل، تتجه AMH إلى مرحلة نمو جديدة. وتواصل العلامة نقل قوة الجمال البرازيلي إلى الصالونات والممثلين والشركاء في البرازيل والعالم.",
      image: "/2026.jpg",
      alt: "الرؤية الدولية لـ American Magic Hair عام 2026",
    },
  ],
};

const purposeCopies: Record<"pt-BR" | "en" | "ar", PurposeCopy> = {
  "pt-BR": {
    sectionTitleLine1: "Visão, missão",
    sectionTitleLine2: "e valores",
    intro:
      "Direcionadores que traduzem a forma como a AMH desenvolve produtos, constrói relações comerciais e leva a beleza brasileira para novos mercados.",
    items: [
      {
        label: "Visão",
        title: "Levar a beleza brasileira mais longe",
        text:
          "Ser reconhecida como uma marca brasileira de beleza profissional com presença crescente no Brasil e no mundo, conectando salões, representantes e clientes a produtos de alta performance.",
        icon: "/hg_proposito_2.svg",
      },
      {
        label: "Missão",
        title: "Elevar resultados em salões e lares",
        text:
          "Desenvolver cosméticos capilares profissionais e home care que entreguem tratamento, acabamento e confiança, valorizando o trabalho dos profissionais e a experiência de quem usa AMH.",
        icon: "/hg_proposito_3.svg",
      },
      {
        label: "Valores",
        title: "Cuidado, oportunidade e evolução",
        text:
          "Atuar com qualidade, respeito, visão comercial e compromisso com o crescimento de parceiros, representantes e profissionais que acreditam na força da beleza como negócio e transformação.",
        icon: "/hg_proposito_4.svg",
      },
    ],
  },
  en: {
    sectionTitleLine1: "Vision, mission",
    sectionTitleLine2: "and values",
    intro:
      "Guidelines that express how AMH develops products, builds commercial relationships and brings Brazilian beauty to new markets.",
    items: [
      {
        label: "Vision",
        title: "Take Brazilian beauty further",
        text:
          "To be recognized as a Brazilian professional beauty brand with growing presence in Brazil and worldwide, connecting salons, representatives and clients to high-performance products.",
        icon: "/hg_proposito_2.svg",
      },
      {
        label: "Mission",
        title: "Elevate results in salons and homes",
        text:
          "To develop professional and home care hair cosmetics that deliver treatment, finishing and confidence, valuing professionals’ work and the experience of those who use AMH.",
        icon: "/hg_proposito_3.svg",
      },
      {
        label: "Values",
        title: "Care, opportunity and evolution",
        text:
          "To act with quality, respect, commercial vision and commitment to the growth of partners, representatives and professionals who believe in beauty as business and transformation.",
        icon: "/hg_proposito_4.svg",
      },
    ],
  },
  ar: {
    sectionTitleLine1: "الرؤية والرسالة",
    sectionTitleLine2: "والقيم",
    intro:
      "مبادئ تعبّر عن طريقة AMH في تطوير المنتجات وبناء العلاقات التجارية ونقل الجمال البرازيلي إلى أسواق جديدة.",
    items: [
      {
        label: "الرؤية",
        title: "نقل الجمال البرازيلي إلى آفاق أوسع",
        text:
          "أن تُعرف AMH كعلامة برازيلية احترافية في مجال الجمال بحضور متنامٍ في البرازيل والعالم، تربط الصالونات والممثلين والعملاء بمنتجات عالية الأداء.",
        icon: "/hg_proposito_2.svg",
      },
      {
        label: "الرسالة",
        title: "رفع النتائج في الصالونات والمنازل",
        text:
          "تطوير مستحضرات شعر احترافية ومنزلية تقدم العلاج واللمسة النهائية والثقة، مع تقدير عمل المحترفين وتجربة كل من يستخدم AMH.",
        icon: "/hg_proposito_3.svg",
      },
      {
        label: "القيم",
        title: "العناية والفرصة والتطور",
        text:
          "العمل بجودة واحترام ورؤية تجارية والتزام بنمو الشركاء والممثلين والمحترفين الذين يؤمنون بقوة الجمال كعمل وتحول.",
        icon: "/hg_proposito_4.svg",
      },
    ],
  },
};

function getAboutCopy(locale: string): AboutPageCopy {
  if (locale.startsWith("ar")) {
    return aboutCopies.ar;
  }

  if (locale.startsWith("en")) {
    return aboutCopies.en;
  }

  return aboutCopies["pt-BR"];
}

function getTimelineCopy(locale: string): TimelineItem[] {
  if (locale.startsWith("ar")) {
    return timelineCopies.ar;
  }

  if (locale.startsWith("en")) {
    return timelineCopies.en;
  }

  return timelineCopies["pt-BR"];
}

function getPurposeCopy(locale: string): PurposeCopy {
  if (locale.startsWith("ar")) {
    return purposeCopies.ar;
  }

  if (locale.startsWith("en")) {
    return purposeCopies.en;
  }

  return purposeCopies["pt-BR"];
}

export default function LocalizedAboutPage({
  params,
}: LocalizedAboutPageProps) {
  const { locale } = use(params);
  const currentLocale = getLocale(locale);
  const copy = getAboutCopy(currentLocale);
  const timelineItems = getTimelineCopy(currentLocale);
  const purposeCopy = getPurposeCopy(currentLocale);
  const [activeYear, setActiveYear] = useState(timelineItems[0].year);
  const isArabic = currentLocale.startsWith("ar");
  const activeTimeline =
    timelineItems.find((item) => item.year === activeYear) ?? timelineItems[0];

  const whatsappHref = `https://wa.me/553599307836?text=${encodeURIComponent(
    copy.whatsappMessage,
  )}`;

  return (
    <SiteShell locale={currentLocale}>
      <main
        className="bg-white"
        data-locale={currentLocale}
        style={{
          fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
        }}
      >
        <section className="relative overflow-hidden bg-white">
          <div className="relative w-full">
            <img
              src="/missao.png"
              alt=""
              className="block h-auto w-full"
              draggable={false}
              aria-hidden="true"
            />

            <div
              className="absolute inset-0 z-10 flex w-full items-center px-6 py-8 sm:px-10 lg:px-16"
              style={{
                direction: "ltr",
                textAlign: "left",
              }}
            >
              <div
                className="w-full max-w-[500px]"
                style={{
                  direction: "ltr",
                  textAlign: "left",
                }}
              >
                <h1
                  className="text-[clamp(24px,3vw,48px)] font-semibold leading-[1.04] tracking-[-0.045em] text-black/80"
                  style={{
                    direction: "ltr",
                    textAlign: "left",
                  }}
                >
                  <span
                    className="block"
                    style={{
                      direction: isArabic ? "rtl" : "ltr",
                      textAlign: "left",
                      unicodeBidi: "plaintext",
                    }}
                  >
                    {copy.heroTitleLine1}
                  </span>
                  <span
                    className="block"
                    style={{
                      direction: isArabic ? "rtl" : "ltr",
                      textAlign: "left",
                      unicodeBidi: "plaintext",
                    }}
                  >
                    {copy.heroTitleLine2}
                  </span>
                </h1>

                <p
                  className="mt-4 max-w-[400px] text-[clamp(12px,1vw,15px)] leading-[1.65] text-black/68"
                  style={{
                    direction: isArabic ? "rtl" : "ltr",
                    textAlign: "left",
                    unicodeBidi: "plaintext",
                  }}
                >
                  {copy.heroText}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-w-[150px] items-center justify-center gap-3 rounded-full border border-[#d0b86a] bg-[#d0b86a] px-6 py-3 text-[12px] font-bold uppercase tracking-[0.09em] text-black transition hover:bg-black hover:text-white"
                    style={{
                      direction: "ltr",
                      textAlign: "center",
                    }}
                  >
                    {copy.heroButton}
                    <span aria-hidden="true" className="text-base leading-none">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="bg-[#d0b86a] px-6 py-14 text-black sm:px-10 lg:px-16 lg:py-18"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div
            className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-20"
            dir={isArabic ? "rtl" : "ltr"}
          >
            <div>
              <h2 className="text-[36px] font-semibold leading-[1.02] tracking-[-0.045em] text-black sm:text-[48px] lg:text-[58px]">
                {copy.storyTitle}
              </h2>

              <p className="mt-6 max-w-[560px] text-[18px] font-medium leading-8 text-black/82 sm:text-[20px]">
                {copy.storySubtitle}
              </p>

              <p className="mt-6 max-w-[620px] text-[15px] leading-7 text-black/72 sm:text-[16px] sm:leading-8">
                {copy.storyText}
              </p>
            </div>

            <div className="hidden h-full min-h-[280px] items-center justify-center px-12 lg:flex">
              <img
                src="/logo_branca.png"
                alt="American Magic Hair"
                className="h-auto w-[360px] max-w-full"
                draggable={false}
              />
            </div>
          </div>
        </section>

        <section
          className="bg-white"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div className="bg-[#d0b86a] px-6 sm:px-10 lg:px-16">
            <div
              className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 overflow-x-auto py-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              dir="ltr"
            >
              {timelineItems.map((item) => {
                const isActive = item.year === activeYear;

                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setActiveYear(item.year)}
                    className={`relative shrink-0 px-4 text-[26px] font-extrabold leading-none tracking-[-0.04em] transition sm:text-[32px] lg:text-[38px] ${
                      isActive ? "text-white" : "text-black/72 hover:text-white"
                    }`}
                    aria-pressed={isActive}
                  >
                    {item.year}
                    {isActive && (
                      <span
                        className="absolute left-1/2 top-[calc(100%+26px)] h-0 w-0 -translate-x-1/2 border-l-[20px] border-r-[20px] border-t-[20px] border-l-transparent border-r-transparent border-t-[#d0b86a]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <article
            className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-2"
            dir={isArabic ? "rtl" : "ltr"}
          >
            <div className="h-[320px] overflow-hidden bg-[#f8f6ef] sm:h-[420px] lg:h-[520px]">
              <img
                src={activeTimeline.image}
                alt={activeTimeline.alt}
                className="h-full w-full object-cover object-center"
                draggable={false}
              />
            </div>

            <div className="flex h-[320px] items-center overflow-hidden bg-white px-6 py-10 sm:h-[420px] sm:px-10 lg:h-[520px] lg:px-16">
              <div className="max-w-[620px]">
                <p className="text-[52px] font-extrabold leading-none tracking-[-0.06em] text-[#d0b86a] sm:text-[68px]">
                  {activeTimeline.year}
                </p>

                <h3 className="mt-6 text-[30px] font-semibold leading-[1.08] tracking-[-0.04em] text-black/86 sm:text-[42px]">
                  {activeTimeline.title}
                </h3>

                <p className="mt-6 text-[17px] leading-8 text-black/68 sm:text-[19px] sm:leading-9">
                  {activeTimeline.text}
                </p>
              </div>
            </div>
          </article>
        </section>

        <section
          className="bg-[#f8f6ef] px-6 py-16 text-black sm:px-10 lg:px-16 lg:py-20"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div
            className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-16"
            dir={isArabic ? "rtl" : "ltr"}
          >
            <div>
              <span className="block h-[42px] w-[42px] bg-[#d0b86a] [clip-path:polygon(0_0,100%_0,70%_28%,100%_28%,55%_100%,0_100%,30%_72%,0_72%)]" />

              <h2 className="mt-6 text-[40px] font-extrabold leading-[0.96] tracking-[-0.055em] text-black/88 sm:text-[56px] lg:text-[64px]">
                <span className="block">{purposeCopy.sectionTitleLine1}</span>
                <span className="block text-[#d0b86a]">
                  {purposeCopy.sectionTitleLine2}
                </span>
              </h2>

              <p className="mt-7 max-w-[340px] text-[15px] leading-7 text-black/62">
                {purposeCopy.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {purposeCopy.items.map((item) => (
                <article
                  key={item.label}
                  className="relative min-h-[360px] bg-white px-8 pb-11 pt-9 text-black [clip-path:polygon(0_0,100%_0,100%_90%,0_100%)]"
                >
                  <span
                    className="block h-[68px] w-[68px] bg-[#d0b86a]"
                    style={{
                      WebkitMask: `url(${item.icon}) center / contain no-repeat`,
                      mask: `url(${item.icon}) center / contain no-repeat`,
                    }}
                    aria-hidden="true"
                  />

                  <p className="mt-9 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#d0b86a]">
                    {item.label}
                  </p>

                  <h3 className="mt-3 text-[21px] font-extrabold leading-[1.12] tracking-[-0.035em] text-black/88">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-7 text-black/62">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#1f1f1f] px-6 py-14 text-white sm:px-10 lg:px-16 lg:py-18">
          <div
            className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 md:flex-row md:items-center"
            dir={isArabic ? "rtl" : "ltr"}
          >
            <div className="max-w-[760px]">
              <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-[42px]">
                {copy.ctaTitle}
              </h2>

              <p className="mt-4 text-[17px] leading-8 text-white/68">
                {copy.ctaText}
              </p>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-[210px] items-center justify-center gap-4 rounded-full border border-[#d0b86a] bg-[#d0b86a] px-8 py-4 text-[14px] font-bold uppercase tracking-[0.1em] text-black transition hover:bg-white hover:text-black"
            >
              {copy.ctaButton}
              <span aria-hidden="true" className="text-xl leading-none">
                →
              </span>
            </a>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
