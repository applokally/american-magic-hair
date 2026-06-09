"use client";

import { use, useEffect, useRef, useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { getLocale } from "@/lib/get-locale";

type LocalizedExpansionPageProps = {
  params: Promise<{ locale: string }>;
};

type ExpansionHeroCopy = {
  heroLine1: string;
  heroLine2: string;
  heroText: string;
  heroButton: string;
  whatsappMessage: string;
};

type ExpansionBenefitItem = {
  icon: string;
  title: string;
  text: string;
};

type ExpansionBenefitsCopy = {
  titleLine1: string;
  titleStrong: string;
  button: string;
  items: ExpansionBenefitItem[];
};

type OperationCountry = {
  label: string;
  detail: string;
  lat: number;
  lng: number;
};

type ExpansionOperationsCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  countries: OperationCountry[];
  notes: Array<{ label: string; text: string }>;
};

type FactoryStoryVideo = {
  src: string;
  label: string;
};

type FactoryStructureCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  body: string;
  sealTitle: string;
  sealText: string;
  sealAlt: string;
  anvisaTitle: string;
  anvisaText: string;
  anvisaAlt: string;
  stories: FactoryStoryVideo[];
};

const expansionHeroCopies: Record<"pt-BR" | "en" | "ar", ExpansionHeroCopy> = {
  "pt-BR": {
    heroLine1: "Expansão AMH",
    heroLine2: "no Brasil e no mundo.",
    heroText:
      "Conectamos salões, consultores e representantes a uma marca brasileira de cosméticos capilares profissionais, com oportunidade comercial, suporte e visão internacional.",
    heroButton: "Fale com a AMH",
    whatsappMessage:
      "Olá, vim do site e gostaria de saber mais sobre expansão e representação da AMH.",
  },
  en: {
    heroLine1: "AMH expansion",
    heroLine2: "in Brazil and worldwide.",
    heroText:
      "We connect salons, consultants and representatives to a Brazilian professional hair cosmetics brand with business opportunity, support and an international vision.",
    heroButton: "Contact AMH",
    whatsappMessage:
      "Hello, I came from the website and would like to know more about AMH expansion and representation.",
  },
  ar: {
    heroLine1: "توسع AMH",
    heroLine2: "في البرازيل والعالم.",
    heroText:
      "نربط الصالونات والمستشارين والممثلين بعلامة برازيلية احترافية للعناية بالشعر، مع فرصة تجارية ودعم ورؤية دولية.",
    heroButton: "تواصل مع AMH",
    whatsappMessage:
      "مرحباً، جئت من الموقع وأرغب في معرفة المزيد عن توسع وتمثيل AMH.",
  },
};

const expansionBenefitsCopies: Record<
  "pt-BR" | "en" | "ar",
  ExpansionBenefitsCopy
> = {
  "pt-BR": {
    titleLine1: "Expansão comercial",
    titleStrong: "com visão de mercado",
    button: "Falar sobre expansão",
    items: [
      {
        icon: "/Frame123.svg",
        title: "Investimento",
        text: "Modelo pensado para parceiros que desejam atuar com uma marca brasileira de beleza profissional, sem depender de estrutura complexa para começar.",
      },
      {
        icon: "/Frame23.svg",
        title: "Faturamento",
        text: "Produtos de uso recorrente em salões e home care, abrindo espaço para venda consultiva, recompra e crescimento por relacionamento.",
      },
      {
        icon: "/Frame34.svg",
        title: "Estrutura",
        text: "Apoio comercial, materiais de apresentação e posicionamento premium para fortalecer representantes, distribuidores e salões parceiros.",
      },
      {
        icon: "/Frame65.svg",
        title: "Canais de vendas",
        text: "Atuação integrada com salões, consultores, representantes, loja on-line e mercados estratégicos no Brasil e no exterior.",
      },
    ],
  },
  en: {
    titleLine1: "Commercial expansion",
    titleStrong: "with market vision",
    button: "Talk about expansion",
    items: [
      {
        icon: "/Frame123.svg",
        title: "Investment",
        text: "A model designed for partners who want to work with a Brazilian professional beauty brand without depending on a complex structure to start.",
      },
      {
        icon: "/Frame23.svg",
        title: "Revenue potential",
        text: "Products with recurring use in salons and home care, creating room for consultative sales, reorder and relationship-based growth.",
      },
      {
        icon: "/Frame34.svg",
        title: "Structure",
        text: "Commercial support, presentation materials and premium positioning to strengthen representatives, distributors and partner salons.",
      },
      {
        icon: "/Frame65.svg",
        title: "Sales channels",
        text: "Integrated presence through salons, consultants, representatives, online store and strategic markets in Brazil and abroad.",
      },
    ],
  },
  ar: {
    titleLine1: "توسع تجاري",
    titleStrong: "برؤية سوقية",
    button: "تحدث عن التوسع",
    items: [
      {
        icon: "/Frame123.svg",
        title: "الاستثمار",
        text: "نموذج مناسب للشركاء الذين يرغبون في العمل مع علامة برازيلية احترافية في الجمال دون الحاجة إلى هيكل معقد للبدء.",
      },
      {
        icon: "/Frame23.svg",
        title: "فرص المبيعات",
        text: "منتجات ذات استخدام متكرر في الصالونات والعناية المنزلية، ما يفتح المجال للبيع الاستشاري وإعادة الشراء والنمو بالعلاقات.",
      },
      {
        icon: "/Frame34.svg",
        title: "الهيكل",
        text: "دعم تجاري ومواد عرض وتموضع متميز لتعزيز عمل الممثلين والموزعين والصالونات الشريكة.",
      },
      {
        icon: "/Frame65.svg",
        title: "قنوات البيع",
        text: "حضور متكامل عبر الصالونات والمستشارين والممثلين والمتجر الإلكتروني والأسواق الاستراتيجية في البرازيل وخارجها.",
      },
    ],
  },
};

const expansionOperationsCopies: Record<
  "pt-BR" | "en" | "ar",
  ExpansionOperationsCopy
> = {
  "pt-BR": {
    eyebrow: "Operações e presença comercial",
    title: "AMH conectando Brasil e mercados internacionais",
    subtitle:
      "A expansão da AMH une origem brasileira, relacionamento comercial e presença em regiões estratégicas para levar cosméticos capilares profissionais a novos salões, representantes e distribuidores.",
    countries: [
      { label: "Brasil", detail: "Origem e base comercial", lat: -14.235, lng: -51.9253 },
      { label: "Dubai", detail: "Hub estratégico no Oriente Médio", lat: 25.2048, lng: 55.2708 },
      { label: "Irã", detail: "Relacionamento regional", lat: 32.4279, lng: 53.688 },
      { label: "Emirados Árabes Unidos", detail: "Presença e conexões comerciais", lat: 24.4539, lng: 54.3773 },
      { label: "Turquia", detail: "Ponte entre Europa e Oriente Médio", lat: 38.9637, lng: 35.2433 },
    ],
    notes: [
      {
        label: "Brasil",
        text: "Marca brasileira com atuação voltada para salões, profissionais e linhas de cuidado capilar.",
      },
      {
        label: "Oriente Médio",
        text: "Conexões comerciais em Dubai, Emirados Árabes Unidos, Irã e Turquia para ampliar presença e distribuição.",
      },
    ],
  },
  en: {
    eyebrow: "Operations and commercial presence",
    title: "AMH connecting Brazil and international markets",
    subtitle:
      "AMH expansion combines Brazilian origin, commercial relationships and presence in strategic regions to bring professional hair cosmetics to new salons, representatives and distributors.",
    countries: [
      { label: "Brazil", detail: "Origin and commercial base", lat: -14.235, lng: -51.9253 },
      { label: "Dubai", detail: "Strategic Middle East hub", lat: 25.2048, lng: 55.2708 },
      { label: "Iran", detail: "Regional relationship", lat: 32.4279, lng: 53.688 },
      { label: "United Arab Emirates", detail: "Commercial presence and connections", lat: 24.4539, lng: 54.3773 },
      { label: "Turkey", detail: "Bridge between Europe and the Middle East", lat: 38.9637, lng: 35.2433 },
    ],
    notes: [
      {
        label: "Brazil",
        text: "A Brazilian brand focused on salons, professionals and hair care lines.",
      },
      {
        label: "Middle East",
        text: "Commercial connections in Dubai, the United Arab Emirates, Iran and Turkey to expand presence and distribution.",
      },
    ],
  },
  ar: {
    eyebrow: "العمليات والحضور التجاري",
    title: "AMH تربط البرازيل بالأسواق الدولية",
    subtitle:
      "يجمع توسع AMH بين الأصل البرازيلي والعلاقات التجارية والحضور في مناطق استراتيجية لنقل مستحضرات العناية بالشعر الاحترافية إلى صالونات وممثلين وموزعين جدد.",
    countries: [
      { label: "البرازيل", detail: "الأصل والقاعدة التجارية", lat: -14.235, lng: -51.9253 },
      { label: "دبي", detail: "مركز استراتيجي في الشرق الأوسط", lat: 25.2048, lng: 55.2708 },
      { label: "إيران", detail: "علاقات إقليمية", lat: 32.4279, lng: 53.688 },
      { label: "الإمارات العربية المتحدة", detail: "حضور وروابط تجارية", lat: 24.4539, lng: 54.3773 },
      { label: "تركيا", detail: "جسر بين أوروبا والشرق الأوسط", lat: 38.9637, lng: 35.2433 },
    ],
    notes: [
      {
        label: "البرازيل",
        text: "علامة برازيلية تركز على الصالونات والمحترفين وخطوط العناية بالشعر.",
      },
      {
        label: "الشرق الأوسط",
        text: "روابط تجارية في دبي والإمارات العربية المتحدة وإيران وتركيا لتوسيع الحضور والتوزيع.",
      },
    ],
  },
};



const factoryStructureCopies: Record<"pt-BR" | "en" | "ar", FactoryStructureCopy> = {
  "pt-BR": {
    eyebrow: "Estrutura fabril",
    title: "Fabricação com padrão profissional para salões e parceiros",
    subtitle:
      "A AMH desenvolve suas linhas com foco em performance, estabilidade e acabamento premium, atendendo profissionais que precisam de resultado consistente no salão e clientes que desejam manter o cuidado em casa.",
    body:
      "Da escolha das matérias-primas ao envase, cada etapa valoriza tecnologia cosmética, controle de qualidade e apresentação comercial. A produção apoia o crescimento da marca no Brasil e em novos mercados, fortalecendo representantes, distribuidores e salões que trabalham com produtos capilares profissionais.",
    sealTitle: "Compromisso com cuidado",
    sealText:
      "Produtos pensados para beleza, responsabilidade e uma experiência profissional mais segura para quem aplica e para quem utiliza.",
    sealAlt: "Selo de compromisso com cuidado e respeito aos animais",
    anvisaTitle: "Padrão regulatório",
    anvisaText:
      "Produtos desenvolvidos com atenção às exigências do mercado brasileiro, comunicação responsável e regularização conforme normas aplicáveis da ANVISA.",
    anvisaAlt: "Selo Anvisa",
    stories: [
      { src: "/fab01.mp4", label: "Processo fabril AMH 1" },
      { src: "/fab02.mp4", label: "Processo fabril AMH 2" },
      { src: "/fab03.mp4", label: "Processo fabril AMH 3" },
    ],
  },
  en: {
    eyebrow: "Manufacturing structure",
    title: "Professional-standard production for salons and partners",
    subtitle:
      "AMH develops its lines with a focus on performance, stability and premium finishing, serving professionals who need consistent salon results and clients who want to maintain care at home.",
    body:
      "From ingredient selection to packaging, each stage values cosmetic technology, quality control and commercial presentation. Production supports the brand’s growth in Brazil and new markets, strengthening representatives, distributors and salons working with professional hair products.",
    sealTitle: "Commitment to care",
    sealText:
      "Products designed for beauty, responsibility and a safer professional experience for those who apply and those who use them.",
    sealAlt: "Seal of commitment to care and respect for animals",
    anvisaTitle: "Regulatory standard",
    anvisaText:
      "Products developed with attention to Brazilian market requirements, responsible communication and regularization according to applicable ANVISA standards.",
    anvisaAlt: "Anvisa seal",
    stories: [
      { src: "/fab01.mp4", label: "AMH manufacturing process 1" },
      { src: "/fab02.mp4", label: "AMH manufacturing process 2" },
      { src: "/fab03.mp4", label: "AMH manufacturing process 3" },
    ],
  },
  ar: {
    eyebrow: "الهيكل التصنيعي",
    title: "تصنيع بمعايير احترافية للصالونات والشركاء",
    subtitle:
      "تطور AMH خطوطها مع التركيز على الأداء والثبات واللمسة النهائية المميزة، لخدمة المحترفين الذين يحتاجون إلى نتائج ثابتة في الصالون والعملاء الذين يرغبون في الحفاظ على العناية في المنزل.",
    body:
      "من اختيار المواد الخام إلى التعبئة، تهتم كل مرحلة بالتكنولوجيا التجميلية ومراقبة الجودة والعرض التجاري. يدعم الإنتاج نمو العلامة في البرازيل والأسواق الجديدة، ويقوي عمل الممثلين والموزعين والصالونات التي تعمل بمنتجات شعر احترافية.",
    sealTitle: "التزام بالعناية",
    sealText:
      "منتجات مصممة للجمال والمسؤولية وتجربة احترافية أكثر أماناً لمن يطبقها ومن يستخدمها.",
    sealAlt: "ختم الالتزام بالعناية واحترام الحيوانات",
    anvisaTitle: "معايير تنظيمية",
    anvisaText:
      "منتجات مطورة مع الاهتمام بمتطلبات السوق البرازيلي والتواصل المسؤول والامتثال للمعايير المعمول بها لدى ANVISA.",
    anvisaAlt: "ختم أنفيسا",
    stories: [
      { src: "/fab01.mp4", label: "عملية تصنيع AMH 1" },
      { src: "/fab02.mp4", label: "عملية تصنيع AMH 2" },
      { src: "/fab03.mp4", label: "عملية تصنيع AMH 3" },
    ],
  },
};

function getExpansionHeroCopy(locale: string): ExpansionHeroCopy {
  if (locale.startsWith("ar")) {
    return expansionHeroCopies.ar;
  }

  if (locale.startsWith("en")) {
    return expansionHeroCopies.en;
  }

  return expansionHeroCopies["pt-BR"];
}

function getExpansionBenefitsCopy(locale: string): ExpansionBenefitsCopy {
  if (locale.startsWith("ar")) {
    return expansionBenefitsCopies.ar;
  }

  if (locale.startsWith("en")) {
    return expansionBenefitsCopies.en;
  }

  return expansionBenefitsCopies["pt-BR"];
}

function getExpansionOperationsCopy(locale: string): ExpansionOperationsCopy {
  if (locale.startsWith("ar")) {
    return expansionOperationsCopies.ar;
  }

  if (locale.startsWith("en")) {
    return expansionOperationsCopies.en;
  }

  return expansionOperationsCopies["pt-BR"];
}

function getFactoryStructureCopy(locale: string): FactoryStructureCopy {
  if (locale.startsWith("ar")) {
    return factoryStructureCopies.ar;
  }

  if (locale.startsWith("en")) {
    return factoryStructureCopies.en;
  }

  return factoryStructureCopies["pt-BR"];
}

function loadLeafletScript() {
  return new Promise<void>((resolve, reject) => {
    if (typeof window === "undefined") {
      resolve();
      return;
    }

    if ((window as unknown as { L?: unknown }).L) {
      resolve();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      "script[data-amh-leaflet-js]",
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener("error", () => reject(), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.dataset.amhLeafletJs = "true";
    script.onload = () => resolve();
    script.onerror = () => reject();
    document.body.appendChild(script);
  });
}

function loadLeafletStyles() {
  if (typeof document === "undefined") {
    return;
  }

  const existingStyle = document.querySelector<HTMLLinkElement>(
    "link[data-amh-leaflet-css]",
  );

  if (existingStyle) {
    return;
  }

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
  link.dataset.amhLeafletCss = "true";
  document.head.appendChild(link);
}

function LeafletOperationsMap({
  countries,
}: {
  countries: OperationCountry[];
}) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;

    const buildMap = async () => {
      loadLeafletStyles();
      await loadLeafletScript();

      if (cancelled || !mapRef.current || mapInstanceRef.current) {
        return;
      }

      const L = (window as unknown as { L: any }).L;

      const map = L.map(mapRef.current, {
        zoomControl: true,
        scrollWheelZoom: false,
        attributionControl: true,
        zoomSnap: 0.1,
        zoomDelta: 0.25,
      });

      mapInstanceRef.current = map;

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
          subdomains: "abcd",
          maxZoom: 19,
        },
      ).addTo(map);

      const amhIcon = L.divIcon({
        className: "amh-expansion-map-pin",
        iconSize: [38, 48],
        iconAnchor: [19, 48],
        popupAnchor: [0, -42],
        html: `
          <svg width="38" height="48" viewBox="0 0 38 48" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 12px 12px rgba(0,0,0,0.24));">
            <path d="M19 0C8.5 0 0 8.5 0 19C0 33.4 19 48 19 48C19 48 38 33.4 38 19C38 8.5 29.5 0 19 0Z" fill="#d0b86a"/>
            <circle cx="19" cy="18.7" r="7" fill="#1f1f1f"/>
          </svg>
        `,
      });

      const bounds = L.latLngBounds(
        countries.map((country) => [country.lat, country.lng]),
      );

      countries.forEach((country) => {
        L.marker([country.lat, country.lng], { icon: amhIcon })
          .addTo(map)
          .bindPopup(
            `<strong>${country.label}</strong><br/><span>${country.detail}</span>`,
          );
      });

      map.fitBounds(bounds, {
        padding: [82, 82],
        maxZoom: 2.7,
      });

      window.setTimeout(() => {
        map.setZoom(map.getZoom() - 0.3);
        map.invalidateSize();
      }, 250);
    };

    buildMap().catch(() => undefined);

    return () => {
      cancelled = true;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [countries]);

  return (
    <div className="relative min-h-[390px] overflow-hidden border border-black/5 bg-[#e9eef0] lg:min-h-[520px]">
      <div ref={mapRef} className="absolute inset-0 z-10 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-white/55 to-transparent" />
    </div>
  );
}


function FactoryStoriesPhone({
  stories,
}: {
  stories: FactoryStoryVideo[];
}) {
  const [currentStory, setCurrentStory] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % stories.length);
    }, 6200);

    return () => window.clearInterval(timer);
  }, [stories.length]);

  const story = stories[currentStory];

  return (
    <div className="relative mx-auto w-full max-w-[285px] sm:max-w-[320px] lg:max-w-[342px]">
      <div className="relative rounded-[3rem] border-[9px] border-[#111111] bg-[#111111] shadow-[0_28px_80px_rgba(0,0,0,0.28)]">
        <div className="absolute left-1/2 top-2 z-30 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-[#111111]" />
        <div className="relative aspect-[9/16] overflow-hidden rounded-[2.25rem] bg-black">
          <video
            key={story.src}
            className="h-full w-full object-cover"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={() =>
              setCurrentStory((prev) => (prev + 1) % stories.length)
            }
          >
            <source src={story.src} type="video/mp4" />
          </video>

          <div className="pointer-events-none absolute inset-x-4 top-5 z-20 flex gap-1.5">
            {stories.map((item, index) => (
              <span
                key={item.src}
                className={`h-1 flex-1 rounded-full ${
                  index === currentStory ? "bg-[#d0b86a]" : "bg-white/42"
                }`}
              />
            ))}
          </div>

        </div>
      </div>

      <div className="absolute -right-5 top-[18%] hidden h-24 w-2 rounded-full bg-[#111111] sm:block" />
    </div>
  );
}

export default function LocalizedExpansionPage({
  params,
}: LocalizedExpansionPageProps) {
  const { locale } = use(params);
  const currentLocale = getLocale(locale);
  const copy = getExpansionHeroCopy(currentLocale);
  const benefits = getExpansionBenefitsCopy(currentLocale);
  const operations = getExpansionOperationsCopy(currentLocale);
  const factory = getFactoryStructureCopy(currentLocale);
  const isArabic = currentLocale.startsWith("ar");

  const whatsappHref = `https://wa.me/553599307836?text=${encodeURIComponent(
    copy.whatsappMessage,
  )}`;

  return (
    <SiteShell locale={currentLocale}>
      <main className="bg-white" data-locale={currentLocale}>
        <section className="relative overflow-hidden bg-white lg:min-h-[635px]">
          <div className="hidden lg:block">
            <div className="absolute inset-y-0 right-0 z-10 h-full w-[72%] overflow-hidden">
              <video
                className="h-full w-full object-cover object-center"
                style={{
                  transform: "scale(1.34)",
                  transformOrigin: "center center",
                }}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src="/expansao.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 h-full w-[72%] overflow-visible">
              <img
                src="/mascara_hero.png"
                alt=""
                className="absolute top-0 h-full w-auto max-w-none object-contain"
                style={{ left: "calc(5% - 225px)" }}
                draggable={false}
                aria-hidden="true"
              />
            </div>

            <div
              className="absolute inset-y-0 z-40 flex w-full items-center"
              style={{
                left: 0,
                right: "auto",
                direction: "ltr",
                textAlign: "left",
              }}
            >
              <div
                className="w-full max-w-[500px] px-10 pb-10 pt-10 sm:px-14 lg:px-0"
                style={{
                  marginLeft: "4.1vw",
                  marginRight: "auto",
                  direction: "ltr",
                  textAlign: "left",
                  fontFamily:
                    "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
                }}
              >
                <h1
                  className="max-w-[430px] text-[32px] font-semibold leading-[1.08] tracking-[-0.045em] text-black/80 sm:text-[38px] lg:text-[44px]"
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
                    {copy.heroLine1}
                  </span>
                  <span
                    className="block"
                    style={{
                      direction: isArabic ? "rtl" : "ltr",
                      textAlign: "left",
                      unicodeBidi: "plaintext",
                    }}
                  >
                    {copy.heroLine2}
                  </span>
                </h1>

                <p
                  className="mt-5 max-w-[430px] text-[14px] font-normal leading-7 text-black/70 sm:text-[15px]"
                  style={{
                    direction: isArabic ? "rtl" : "ltr",
                    textAlign: "left",
                    unicodeBidi: "plaintext",
                  }}
                >
                  {copy.heroText}
                </p>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex min-w-[168px] items-center justify-center gap-3 rounded-full border border-[#d0b86a] bg-[#d0b86a] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-black transition hover:bg-black hover:text-white"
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

          <div className="relative h-[155px] overflow-hidden bg-white sm:h-[210px] lg:hidden">
            <div className="absolute inset-y-0 right-0 z-10 h-full w-[72%] overflow-hidden">
              <video
                className="h-full w-full object-cover object-center"
                style={{
                  transform: "scale(1.42)",
                  transformOrigin: "center center",
                }}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src="/expansao.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 h-full w-[72%] overflow-visible">
              <img
                src="/mascara_hero.png"
                alt=""
                className="absolute top-0 h-full w-auto max-w-none object-contain"
                style={{ left: "calc(5% - 225px)" }}
                draggable={false}
                aria-hidden="true"
              />
            </div>

            <div
              className="absolute inset-y-0 left-0 z-40 flex w-[45%] items-center pl-6 sm:pl-10"
              style={{
                direction: "ltr",
                textAlign: "left",
                fontFamily:
                  "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
              }}
            >
              <div className="w-full">
                <h1
                  className="text-[clamp(13px,3.8vw,23px)] font-semibold leading-[1.06] tracking-[-0.045em] text-black/80"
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
                    {copy.heroLine1}
                  </span>
                  <span
                    className="block"
                    style={{
                      direction: isArabic ? "rtl" : "ltr",
                      textAlign: "left",
                      unicodeBidi: "plaintext",
                    }}
                  >
                    {copy.heroLine2}
                  </span>
                </h1>

                <p
                  className="mt-2 hidden text-[8px] leading-[1.55] text-black/65 sm:block sm:text-[10px]"
                  style={{
                    direction: isArabic ? "rtl" : "ltr",
                    textAlign: "left",
                    unicodeBidi: "plaintext",
                  }}
                >
                  {copy.heroText}
                </p>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-w-[72px] items-center justify-center gap-2 rounded-full border border-[#d0b86a] bg-[#d0b86a] px-3 py-1.5 text-[6.5px] font-bold uppercase tracking-[0.08em] text-black transition hover:bg-black hover:text-white sm:min-w-[96px] sm:px-4 sm:py-2 sm:text-[8px]"
                  style={{
                    direction: "ltr",
                    textAlign: "center",
                  }}
                >
                  {copy.heroButton}
                  <span
                    aria-hidden="true"
                    className="text-[9px] leading-none sm:text-xs"
                  >
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          className="bg-white px-6 py-16 text-black sm:px-10 lg:px-16 lg:py-24"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div className="mx-auto max-w-[1340px]">
            <div
              className="mx-auto max-w-[880px] text-center"
              dir={isArabic ? "rtl" : "ltr"}
            >
              <h2 className="text-[30px] font-light leading-[1.08] tracking-[-0.04em] text-black/80 sm:text-[42px] lg:text-[52px]">
                {benefits.titleLine1}
                <strong className="block font-semibold text-[#d0b86a]">
                  {benefits.titleStrong}
                </strong>
              </h2>
            </div>

            <div
              className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-12"
              dir={isArabic ? "rtl" : "ltr"}
            >
              {benefits.items.map((item) => (
                <article
                  key={item.title}
                  className="text-left"
                  dir={isArabic ? "rtl" : "ltr"}
                >
                  <span
                    className="block h-[72px] w-[72px] bg-[#d0b86a] sm:h-[86px] sm:w-[86px]"
                    style={{
                      WebkitMask: `url(${item.icon}) center / contain no-repeat`,
                      mask: `url(${item.icon}) center / contain no-repeat`,
                    }}
                    aria-hidden="true"
                  />

                  <h3 className="mt-7 max-w-[260px] text-[21px] font-semibold leading-[1.08] tracking-[-0.025em] text-black/90 sm:text-[23px]">
                    {item.title}
                  </h3>

                  <p className="mt-5 max-w-[305px] text-[15px] font-normal leading-7 text-black/68 sm:text-[16px]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-14 flex justify-center lg:mt-16">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-[250px] items-center justify-center gap-4 rounded-full border border-[#d0b86a] bg-[#d0b86a] px-8 py-4 text-[13px] font-bold uppercase tracking-[0.1em] text-black transition hover:bg-black hover:text-white"
              >
                {benefits.button}
                <span aria-hidden="true" className="text-xl leading-none">
                  →
                </span>
              </a>
            </div>
          </div>
        </section>

        <section
          className="bg-white px-6 py-14 sm:px-10 lg:px-16 lg:py-20"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div className="mx-auto grid max-w-[1520px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.96fr)_minmax(330px,0.58fr)] lg:gap-10">
            <div className="max-w-[720px]" dir={isArabic ? "rtl" : "ltr"}>
              <h2 className="max-w-[650px] text-[30px] font-semibold leading-[1.08] tracking-[-0.04em] text-black/90 sm:text-[40px] lg:text-[50px]">
                {factory.title}
              </h2>

              <p className="mt-6 max-w-[670px] text-[17px] font-medium leading-8 text-black/75 sm:text-[19px]">
                {factory.subtitle}
              </p>

              <p className="mt-5 max-w-[670px] text-[15px] leading-8 text-black/62 sm:text-[16px]">
                {factory.body}
              </p>

              <div className="mt-8 grid max-w-[720px] grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#d0b86a] bg-white p-1 shadow-[0_14px_36px_rgba(0,0,0,0.10)] sm:h-28 sm:w-28">
                    <img
                      src="/animais.jpg"
                      alt={factory.sealAlt}
                      className="h-full w-full rounded-full object-cover"
                      draggable={false}
                    />
                  </div>

                  <div>
                    <h3 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-black/90">
                      {factory.sealTitle}
                    </h3>
                    <p className="mt-2 text-[13px] leading-6 text-black/58">
                      {factory.sealText}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#d0b86a] bg-white p-1 shadow-[0_14px_36px_rgba(0,0,0,0.10)] sm:h-28 sm:w-28">
                    <img
                      src="/anvisa.png"
                      alt={factory.anvisaAlt}
                      className="h-full w-full rounded-full object-cover"
                      draggable={false}
                    />
                  </div>

                  <div>
                    <h3 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-black/90">
                      {factory.anvisaTitle}
                    </h3>
                    <p className="mt-2 text-[13px] leading-6 text-black/58">
                      {factory.anvisaText}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end lg:justify-self-end">
              <FactoryStoriesPhone stories={factory.stories} />
            </div>
          </div>
        </section>
        <section
          className="bg-[#f8f6ef] px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <LeafletOperationsMap countries={operations.countries} />

            <div dir={isArabic ? "rtl" : "ltr"}>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#d0b86a]">
                {operations.eyebrow}
              </p>

              <h2 className="mt-4 max-w-[620px] text-[32px] font-semibold leading-[1.08] tracking-[-0.04em] text-black/90 sm:text-[42px] lg:text-[52px]">
                {operations.title}
              </h2>

              <p className="mt-6 max-w-[620px] text-[16px] leading-8 text-black/68 sm:text-[18px]">
                {operations.subtitle}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {operations.notes.map((note) => (
                  <div key={note.label}>
                    <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-black/90">
                      {note.label}
                    </h3>
                    <p className="mt-3 text-[15px] leading-7 text-black/62">
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>


      </main>
    </SiteShell>
  );
}
