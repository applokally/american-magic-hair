"use client";

import { use, useEffect, useRef, useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { getLocale } from "@/lib/get-locale";

type LocalizedHomePageProps = {
  params: Promise<{ locale: string }>;
};

type HomeCopy = {
  heroLine1: string;
  heroLine2: string;
  heroButton: string;
  whatsappMessage: string;
};

type CarouselSlide = {
  title: string;
  text: string;
  button: string;
  image: string;
  alt: string;
  action: "about" | "products" | "representative";
};

type AboutAmhItem = {
  icon: string;
  title: string;
  text: string;
};

type AboutAmhCopy = {
  titleStart: string;
  titleStrong: string;
  button: string;
  items: AboutAmhItem[];
};

type ProductLine = {
  title: string;
  text: string;
  image: string;
  alt: string;
  href: string;
};

type ProductLinesCopy = {
  titleLine1: string;
  titleStrong: string;
  subtitle: string;
  button: string;
  lines: ProductLine[];
};


type FooterCtaItem = {
  icon: string;
  title: string;
  button: string;
  action: "consultant" | "representative" | "products";
};

type FooterCtaCopy = {
  items: FooterCtaItem[];
};

type NewsletterCopy = {
  title: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  submit: string;
  privacy: string;
};


const homeCopies: Record<"pt-BR" | "en" | "ar", HomeCopy> = {
  "pt-BR": {
    heroLine1: "Tenha a AMH",
    heroLine2: "em seu salão",
    heroButton: "Saiba mais",
    whatsappMessage: "Olá, vim do site e queria saber mais sobre a AMH.",
  },
  en: {
    heroLine1: "Bring AMH",
    heroLine2: "to your salon",
    heroButton: "Learn more",
    whatsappMessage:
      "Hello, I came from the website and would like to know more about AMH.",
  },
  ar: {
    heroLine1: "وفّر AMH",
    heroLine2: "في صالونك",
    heroButton: "اعرف المزيد",
    whatsappMessage: "مرحباً، جئت من الموقع وأرغب في معرفة المزيد عن AMH.",
  },
};

const carouselCopies: Record<"pt-BR" | "en" | "ar", CarouselSlide[]> = {
  "pt-BR": [
    {
      title: "Uma marca brasileira em expansão internacional",
      text: "A American Magic Hair é uma marca brasileira que vem conquistando espaço no mercado da beleza com posicionamento profissional, identidade premium e presença em mercados estratégicos do Oriente Médio, incluindo Dubai. Uma marca criada para crescer, conectar culturas e levar a força da beleza brasileira para o mundo.",
      button: "Conheça a AMH",
      image: "/arabe.jpg",
      alt: "American Magic Hair em expansão internacional",
      action: "about",
    },
    {
      title: "Linha profissional e home care",
      text: "A AMH oferece produtos desenvolvidos para salões e para a rotina de cuidados em casa. São soluções que unem tratamento, manutenção, brilho e performance, ajudando profissionais e clientes a conquistarem resultados de alto padrão todos os dias.",
      button: "Ver produtos",
      image: "/prod7.png",
      alt: "Produtos American Magic Hair",
      action: "products",
    },
    {
      title: "Representação comercial",
      text: "Seja um representante comercial da AMH no Brasil ou no mundo. Faça parte de uma marca em crescimento, com identidade forte, produtos profissionais e oportunidade real para parceiros que desejam atuar no mercado da beleza com visão internacional.",
      button: "Seja representante",
      image: "/lideres.JPG",
      alt: "Representantes American Magic Hair",
      action: "representative",
    },
  ],
  en: [
    {
      title: "A Brazilian brand in international expansion",
      text: "American Magic Hair is a Brazilian brand gaining space in the beauty market with professional positioning, premium identity and presence in strategic Middle Eastern markets, including Dubai. A brand created to grow, connect cultures and bring the strength of Brazilian beauty to the world.",
      button: "Discover AMH",
      image: "/arabe.jpg",
      alt: "American Magic Hair international expansion",
      action: "about",
    },
    {
      title: "Professional line and home care",
      text: "AMH offers products developed for salons and for the home care routine. Its solutions combine treatment, maintenance, shine and performance, helping professionals and customers achieve high-standard results every day.",
      button: "View products",
      image: "/prod7.png",
      alt: "American Magic Hair products",
      action: "products",
    },
    {
      title: "Commercial representation",
      text: "Become an AMH commercial representative in Brazil or anywhere in the world. Be part of a growing brand with strong identity, professional products and real opportunity for partners who want to work in the beauty market with an international vision.",
      button: "Become a representative",
      image: "/lideres.JPG",
      alt: "American Magic Hair representatives",
      action: "representative",
    },
  ],
  ar: [
    {
      title: "علامة برازيلية في توسع دولي",
      text: "تواصل American Magic Hair ترسيخ مكانتها في سوق الجمال من خلال هوية احترافية وصورة متميزة وحضور في أسواق استراتيجية في الشرق الأوسط، بما في ذلك دبي. علامة صُممت للنمو، وربط الثقافات، ونقل قوة الجمال البرازيلي إلى العالم.",
      button: "اكتشف AMH",
      image: "/arabe.jpg",
      alt: "توسع American Magic Hair الدولي",
      action: "about",
    },
    {
      title: "خط احترافي وعناية منزلية",
      text: "تقدم AMH منتجات مطورة للصالونات ولروتين العناية المنزلية. حلول تجمع بين العلاج والصيانة واللمعان والأداء، لتساعد المتخصصين والعملاء على تحقيق نتائج عالية المستوى كل يوم.",
      button: "عرض المنتجات",
      image: "/prod7.png",
      alt: "منتجات American Magic Hair",
      action: "products",
    },
    {
      title: "التمثيل التجاري",
      text: "كن ممثلاً تجارياً لـ AMH في البرازيل أو في أي مكان في العالم. انضم إلى علامة في نمو مستمر، بهوية قوية ومنتجات احترافية وفرصة حقيقية للشركاء الذين يرغبون في العمل في سوق الجمال برؤية دولية.",
      button: "كن ممثلاً",
      image: "/lideres.JPG",
      alt: "ممثلو American Magic Hair",
      action: "representative",
    },
  ],
};

const aboutAmhCopies: Record<"pt-BR" | "en" | "ar", AboutAmhCopy> = {
  "pt-BR": {
    titleStart: "Quem é a",
    titleStrong: "American Magic Hair",
    button: "Fale com a AMH",
    items: [
      {
        icon: "/home-icon1.svg",
        title: "Marca brasileira",
        text: "Criada no Brasil com identidade profissional e foco em cosméticos capilares de alta performance.",
      },
      {
        icon: "/home-icon2.svg",
        title: "Desde 2012",
        text: "Uma trajetória construída para atender profissionais da beleza e consumidores exigentes.",
      },
      {
        icon: "/home-icon3.svg",
        title: "linha Profissional",
        text: "Produtos desenvolvidos para salões que buscam resultado, performance e acabamento premium.",
      },
      {
        icon: "/home-icon4.svg",
        title: "Home care",
        text: "Cuidados para manter o tratamento e a beleza dos fios também na rotina de casa.",
      },
      {
        icon: "/home-icon5.svg",
        title: "Internacional",
        text: "Uma marca brasileira em expansão, com conexão com mercados estratégicos como o Oriente Médio.",
      },
      {
        icon: "/home-icon6.svg",
        title: "Oportunidade",
        text: "Modelo aberto para representantes e parceiros que desejam crescer junto com a AMH.",
      },
    ],
  },
  en: {
    titleStart: "Who is",
    titleStrong: "American Magic Hair",
    button: "Talk to AMH",
    items: [
      {
        icon: "/home-icon1.svg",
        title: "Brazilian brand",
        text: "Created in Brazil with professional identity and focus on high-performance hair cosmetics.",
      },
      {
        icon: "/home-icon2.svg",
        title: "Since 2012",
        text: "A journey built to serve beauty professionals and demanding consumers.",
      },
      {
        icon: "/home-icon3.svg",
        title: "Professional line",
        text: "Products developed for salons looking for results, performance and premium finishing.",
      },
      {
        icon: "/home-icon4.svg",
        title: "Home care",
        text: "Care solutions to maintain treatment and hair beauty in the daily home routine.",
      },
      {
        icon: "/home-icon5.svg",
        title: "International",
        text: "A Brazilian brand in expansion, connected to strategic markets such as the Middle East.",
      },
      {
        icon: "/home-icon6.svg",
        title: "Opportunity",
        text: "An open model for representatives and partners who want to grow with AMH.",
      },
    ],
  },
  ar: {
    titleStart: "من هي",
    titleStrong: "American Magic Hair",
    button: "تواصل مع AMH",
    items: [
      {
        icon: "/home-icon1.svg",
        title: "علامة برازيلية",
        text: "نشأت في البرازيل بهوية احترافية وتركيز على مستحضرات عناية بالشعر عالية الأداء.",
      },
      {
        icon: "/home-icon2.svg",
        title: "منذ عام 2012",
        text: "مسيرة بُنيت لخدمة محترفي الجمال والعملاء الباحثين عن الجودة والنتائج.",
      },
      {
        icon: "/home-icon3.svg",
        title: "خط احترافي",
        text: "منتجات مطورة للصالونات التي تبحث عن الأداء والنتيجة واللمسة النهائية المميزة.",
      },
      {
        icon: "/home-icon4.svg",
        title: "العناية المنزلية",
        text: "حلول تساعد على الحفاظ على العلاج وجمال الشعر ضمن الروتين اليومي في المنزل.",
      },
      {
        icon: "/home-icon5.svg",
        title: "دولية",
        text: "علامة برازيلية في توسع، مع ارتباط بأسواق استراتيجية مثل الشرق الأوسط.",
      },
      {
        icon: "/home-icon6.svg",
        title: "فرصة",
        text: "نموذج مفتوح للممثلين والشركاء الراغبين في النمو مع AMH.",
      },
    ],
  },
};

const productLinesCopies: Record<"pt-BR" | "en" | "ar", ProductLinesCopy> = {
  "pt-BR": {
    titleLine1: "Conheça nossas",
    titleStrong: "linhas de produtos",
    subtitle:
      "Soluções profissionais e home care para diferentes necessidades dos fios, com performance, tratamento e cuidado diário.",
    button: "Ver produtos",
    lines: [
      {
        title: "Protocolo",
        text: "Linha home care para manter o tratamento dos fios com cuidado, disciplina e resultado no dia a dia.",
        image: "/01_vegan.png",
        alt: "Protocolo American Magic Hair",
        href: "https://www.lojaamericanmagic.com/linha-home-care/tratamento-capilar",
      },
      {
        title: "Tratamentos",
        text: "Soluções profissionais para recuperar, fortalecer e equilibrar a fibra capilar dentro do salão.",
        image: "/02_recovery.png",
        alt: "Tratamentos American Magic Hair",
        href: "https://www.lojaamericanmagic.com/profissional/acidificantes",
      },
      {
        title: "kits",
        text: "Combinações completas para facilitar protocolos profissionais, manutenção e resultados consistentes.",
        image: "/03_ouro.png",
        alt: "Kits American Magic Hair",
        href: "https://www.lojaamericanmagic.com/profissional/kits",
      },
      {
        title: "Finalizadores",
        text: "Produtos para acabamento, controle, proteção e brilho, valorizando o resultado final dos fios.",
        image: "/04_essencial.png",
        alt: "Finalizadores American Magic Hair",
        href: "https://www.lojaamericanmagic.com/linha-profissional/tratamento-capilar",
      },
      {
        title: "Alisamentos",
        text: "Soluções profissionais para alinhamento capilar, redução de volume e acabamento sofisticado.",
        image: "/05_botanic.png",
        alt: "Alisamentos American Magic Hair",
        href: "https://www.lojaamericanmagic.com/linha-profissional/alisamento-capilar",
      },
    ],
  },
  en: {
    titleLine1: "Discover our",
    titleStrong: "product lines",
    subtitle:
      "Professional and home care solutions for different hair needs, combining performance, treatment and daily care.",
    button: "View products",
    lines: [
      {
        title: "Protocol",
        text: "Home care line created to maintain hair treatment with discipline, care and daily results.",
        image: "/01_vegan.png",
        alt: "American Magic Hair protocol",
        href: "https://www.lojaamericanmagic.com/linha-home-care/tratamento-capilar",
      },
      {
        title: "Treatments",
        text: "Professional solutions to recover, strengthen and balance the hair fiber inside the salon.",
        image: "/02_recovery.png",
        alt: "American Magic Hair treatments",
        href: "https://www.lojaamericanmagic.com/profissional/acidificantes",
      },
      {
        title: "kits",
        text: "Complete combinations designed to simplify professional protocols, maintenance and results.",
        image: "/03_ouro.png",
        alt: "American Magic Hair kits",
        href: "https://www.lojaamericanmagic.com/profissional/kits",
      },
      {
        title: "Finishers",
        text: "Products for finishing, control, protection and shine, enhancing the final result of the hair.",
        image: "/04_essencial.png",
        alt: "American Magic Hair finishers",
        href: "https://www.lojaamericanmagic.com/linha-profissional/tratamento-capilar",
      },
      {
        title: "Smoothing",
        text: "Professional solutions for hair alignment, volume reduction and sophisticated finishing.",
        image: "/05_botanic.png",
        alt: "American Magic Hair smoothing line",
        href: "https://www.lojaamericanmagic.com/linha-profissional/alisamento-capilar",
      },
    ],
  },
  ar: {
    titleLine1: "اكتشف",
    titleStrong: "خطوط منتجاتنا",
    subtitle:
      "حلول احترافية ومنزلية لاحتياجات مختلفة للشعر، تجمع بين الأداء والعلاج والعناية اليومية.",
    button: "عرض المنتجات",
    lines: [
      {
        title: "البروتوكول",
        text: "خط عناية منزلية للحفاظ على علاج الشعر بانضباط واهتمام ونتائج يومية.",
        image: "/01_vegan.png",
        alt: "بروتوكول American Magic Hair",
        href: "https://www.lojaamericanmagic.com/linha-home-care/tratamento-capilar",
      },
      {
        title: "العلاجات",
        text: "حلول احترافية لاستعادة ألياف الشعر وتقويتها وتحقيق التوازن داخل الصالون.",
        image: "/02_recovery.png",
        alt: "علاجات American Magic Hair",
        href: "https://www.lojaamericanmagic.com/profissional/acidificantes",
      },
      {
        title: "kits",
        text: "تركيبات كاملة تسهل البروتوكولات المهنية والصيانة والنتائج المتناسقة.",
        image: "/03_ouro.png",
        alt: "مجموعات American Magic Hair",
        href: "https://www.lojaamericanmagic.com/profissional/kits",
      },
      {
        title: "اللمسات النهائية",
        text: "منتجات للتحكم والحماية واللمعان، تعزز النتيجة النهائية للشعر.",
        image: "/04_essencial.png",
        alt: "مستحضرات اللمسة النهائية American Magic Hair",
        href: "https://www.lojaamericanmagic.com/linha-profissional/tratamento-capilar",
      },
      {
        title: "الفرد",
        text: "حلول احترافية لمحاذاة الشعر وتقليل الحجم والحصول على لمسة راقية.",
        image: "/05_botanic.png",
        alt: "خط الفرد American Magic Hair",
        href: "https://www.lojaamericanmagic.com/linha-profissional/alisamento-capilar",
      },
    ],
  },
};


const footerCtaCopies: Record<"pt-BR" | "en" | "ar", FooterCtaCopy> = {
  "pt-BR": {
    items: [
      {
        icon: "/footer-1.svg",
        title: "Ilumine o seu futuro e transforme a sua história.",
        button: "Seja um consultor AMH.",
        action: "consultant",
      },
      {
        icon: "/footer-2.svg",
        title: "Faça parte de um negócio que cresce com você.",
        button: "Seja um representante.",
        action: "representative",
      },
      {
        icon: "/footer-3.svg",
        title: "Descubra o poder da beleza e do bem-estar AMH.",
        button: "Adquira nossos produtos on-line",
        action: "products",
      },
    ],
  },
  en: {
    items: [
      {
        icon: "/footer-1.svg",
        title: "Light up your future and transform your story.",
        button: "Become an AMH consultant.",
        action: "consultant",
      },
      {
        icon: "/footer-2.svg",
        title: "Be part of a business that grows with you.",
        button: "Become a representative.",
        action: "representative",
      },
      {
        icon: "/footer-3.svg",
        title: "Discover the power of AMH beauty and well-being.",
        button: "Shop our products online",
        action: "products",
      },
    ],
  },
  ar: {
    items: [
      {
        icon: "/footer-1.svg",
        title: "أنر مستقبلك وغيّر قصتك.",
        button: "كن مستشاراً لـ AMH.",
        action: "consultant",
      },
      {
        icon: "/footer-2.svg",
        title: "كن جزءاً من عمل ينمو معك.",
        button: "كن ممثلاً.",
        action: "representative",
      },
      {
        icon: "/footer-3.svg",
        title: "اكتشف قوة الجمال والرفاهية مع AMH.",
        button: "اشترِ منتجاتنا عبر الإنترنت",
        action: "products",
      },
    ],
  },
};

const newsletterCopies: Record<"pt-BR" | "en" | "ar", NewsletterCopy> = {
  "pt-BR": {
    title: "Receba novidades",
    namePlaceholder: "Nome",
    emailPlaceholder: "E-mail",
    submit: "OK",
    privacy: "Eu concordo com a Política de Privacidade",
  },
  en: {
    title: "Get updates",
    namePlaceholder: "Name",
    emailPlaceholder: "E-mail",
    submit: "OK",
    privacy: "I agree with the Privacy Policy",
  },
  ar: {
    title: "استقبل أخبارنا",
    namePlaceholder: "الاسم",
    emailPlaceholder: "البريد الإلكتروني",
    submit: "OK",
    privacy: "أوافق على سياسة الخصوصية",
  },
};


function getHomeCopy(locale: string): HomeCopy {
  if (locale.startsWith("ar")) {
    return homeCopies.ar;
  }

  if (locale.startsWith("en")) {
    return homeCopies.en;
  }

  return homeCopies["pt-BR"];
}

function getCarouselCopy(locale: string): CarouselSlide[] {
  if (locale.startsWith("ar")) {
    return carouselCopies.ar;
  }

  if (locale.startsWith("en")) {
    return carouselCopies.en;
  }

  return carouselCopies["pt-BR"];
}

function getAboutAmhCopy(locale: string): AboutAmhCopy {
  if (locale.startsWith("ar")) {
    return aboutAmhCopies.ar;
  }

  if (locale.startsWith("en")) {
    return aboutAmhCopies.en;
  }

  return aboutAmhCopies["pt-BR"];
}

function getProductLinesCopy(locale: string): ProductLinesCopy {
  if (locale.startsWith("ar")) {
    return productLinesCopies.ar;
  }

  if (locale.startsWith("en")) {
    return productLinesCopies.en;
  }

  return productLinesCopies["pt-BR"];
}


function getFooterCtaCopy(locale: string): FooterCtaCopy {
  if (locale.startsWith("ar")) {
    return footerCtaCopies.ar;
  }

  if (locale.startsWith("en")) {
    return footerCtaCopies.en;
  }

  return footerCtaCopies["pt-BR"];
}

function getNewsletterCopy(locale: string): NewsletterCopy {
  if (locale.startsWith("ar")) {
    return newsletterCopies.ar;
  }

  if (locale.startsWith("en")) {
    return newsletterCopies.en;
  }

  return newsletterCopies["pt-BR"];
}

export default function LocalizedHomePage({
  params,
}: LocalizedHomePageProps) {
  const { locale } = use(params);
  const currentLocale = getLocale(locale);
  const copy = getHomeCopy(currentLocale);
  const carouselSlides = getCarouselCopy(currentLocale);
  const aboutAmh = getAboutAmhCopy(currentLocale);
  const productLines = getProductLinesCopy(currentLocale);
  const footerCta = getFooterCtaCopy(currentLocale);
  const newsletter = getNewsletterCopy(currentLocale);
  const productLinesCarouselRef = useRef<HTMLDivElement | null>(null);
  const isArabic = currentLocale.startsWith("ar");

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isCarouselTransitionEnabled, setIsCarouselTransitionEnabled] =
    useState(true);

  const loopedCarouselSlides = [...carouselSlides, carouselSlides[0]];

  useEffect(() => {
    const timer = setInterval(() => {
      setIsCarouselTransitionEnabled(true);
      setCurrentSlide((prev) => prev + 1);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const whatsappHref = `https://wa.me/553599307836?text=${encodeURIComponent(
    copy.whatsappMessage,
  )}`;

  const consultantWhatsappHref = `https://wa.me/553599307836?text=${encodeURIComponent(
    "Olá, gostaria de saber mais sobre como ser um consultor AMH.",
  )}`;

  const representativeWhatsappHref = `https://wa.me/553599307836?text=${encodeURIComponent(
    "Olá, gostaria de saber mais, sobre como ser um representante comercial AMH.",
  )}`;

  const getCarouselButtonHref = (action: CarouselSlide["action"]) => {
    if (action === "about") {
      return `/${currentLocale}/sobre`;
    }

    if (action === "products") {
      return "https://lojaamericanmagic.com";
    }

    return representativeWhatsappHref;
  };

  const isExternalCarouselAction = (action: CarouselSlide["action"]) => {
    return action === "products" || action === "representative";
  };

  const getFooterCtaHref = (action: FooterCtaItem["action"]) => {
    if (action === "consultant") {
      return consultantWhatsappHref;
    }

    if (action === "representative") {
      return representativeWhatsappHref;
    }

    return "https://lojaamericanmagic.com";
  };

  const handlePrevSlide = () => {
    setIsCarouselTransitionEnabled(true);
    setCurrentSlide((prev) =>
      prev === 0 ? carouselSlides.length - 1 : prev - 1,
    );
  };

  const handleNextSlide = () => {
    setIsCarouselTransitionEnabled(true);
    setCurrentSlide((prev) => prev + 1);
  };

  const handleCarouselTransitionEnd = () => {
    if (currentSlide === carouselSlides.length) {
      setIsCarouselTransitionEnabled(false);
      setCurrentSlide(0);

      window.setTimeout(() => {
        setIsCarouselTransitionEnabled(true);
      }, 40);
    }
  };

  const scrollProductLines = (direction: "prev" | "next") => {
    const carousel = productLinesCarouselRef.current;

    if (!carousel) {
      return;
    }

    const scrollAmount = carousel.clientWidth * 0.85;

    carousel.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <SiteShell locale={currentLocale}>
      <main className="bg-white" data-locale={currentLocale}>
        <section className="relative overflow-hidden bg-white lg:min-h-[635px]">
          <div className="hidden lg:block">
            <div className="absolute inset-y-0 right-0 z-10 h-full w-[72%] overflow-hidden">
              <video
                className="h-full w-full object-cover object-[58%_center]"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src="/amh_hero.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 h-full w-[72%] overflow-visible">
              <img
                src="/mascara_hero.png"
                alt=""
                className="absolute left-[-20%] top-0 h-full w-auto max-w-none object-contain"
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
                className="w-full max-w-[700px] px-10 pb-12 pt-10 sm:px-14 lg:px-0"
                style={{
                  marginLeft: "7.6vw",
                  marginRight: "auto",
                  direction: "ltr",
                  textAlign: "left",
                  fontFamily:
                    "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
                }}
              >
                <h1
                  className="max-w-[620px] text-[43px] font-semibold leading-[1.02] tracking-[-0.045em] text-black/80 sm:text-[55px] lg:text-[65px]"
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

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex min-w-[210px] items-center justify-center gap-4 rounded-full border border-[#d0b86a] bg-black px-8 py-4 text-[15px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#d0b86a] hover:text-black"
                  style={{
                    direction: "ltr",
                    textAlign: "center",
                  }}
                >
                  {copy.heroButton}
                  <span aria-hidden="true" className="text-xl leading-none">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="relative h-[155px] overflow-hidden bg-white sm:h-[210px] lg:hidden">
            <div className="absolute inset-y-0 right-0 z-10 h-full w-[72%] overflow-hidden">
              <video
                className="h-full w-full object-cover object-[58%_center]"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src="/amh_hero.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 h-full w-[72%] overflow-visible">
              <img
                src="/mascara_hero.png"
                alt=""
                className="absolute left-[-20%] top-0 h-full w-auto max-w-none object-contain"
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
                  className="text-[clamp(17px,4.7vw,27px)] font-semibold leading-[1.04] tracking-[-0.045em] text-black/80"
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

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-w-[74px] items-center justify-center gap-2 rounded-full border border-[#d0b86a] bg-black px-4 py-2 text-[7px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#d0b86a] hover:text-black sm:min-w-[110px] sm:px-5 sm:py-2.5 sm:text-[10px]"
                  style={{
                    direction: "ltr",
                    textAlign: "center",
                  }}
                >
                  {copy.heroButton}
                  <span
                    aria-hidden="true"
                    className="text-[10px] leading-none sm:text-sm"
                  >
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          className="relative h-auto overflow-hidden bg-black md:h-[calc(100vh-112px)] md:min-h-[680px] md:max-h-[820px]"
          dir="ltr"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <button
            type="button"
            onClick={handlePrevSlide}
            className="absolute left-0 top-1/2 z-30 flex h-12 w-10 -translate-y-1/2 items-center justify-center bg-white/80 text-[34px] leading-none text-black transition hover:bg-[#d0b86a] hover:text-white sm:h-14 sm:w-12"
            aria-label="Slide anterior"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={handleNextSlide}
            className="absolute right-0 top-1/2 z-30 flex h-12 w-10 -translate-y-1/2 items-center justify-center bg-white/80 text-[34px] leading-none text-black transition hover:bg-[#d0b86a] hover:text-white sm:h-14 sm:w-12"
            aria-label="Próximo slide"
          >
            ›
          </button>

          <div
            className={`flex h-full ${
              isCarouselTransitionEnabled
                ? "transition-transform duration-700 ease-out"
                : ""
            }`}
            onTransitionEnd={handleCarouselTransitionEnd}
            style={{
              transform: `translate3d(-${currentSlide * 100}%, 0, 0)`,
            }}
          >
            {loopedCarouselSlides.map((slide, index) => (
              <article
                key={`${slide.title}-${index}`}
                className="grid min-w-full grid-cols-1 md:h-full md:grid-cols-2"
                dir="ltr"
              >
                <div className="relative h-[360px] overflow-hidden bg-[#ece4d8] sm:h-[480px] md:h-full">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </div>

                <div
                  className="flex min-h-[360px] items-center bg-[#d0b86a] px-8 py-10 text-black sm:px-12 md:h-full md:min-h-0 lg:px-[8.7vw]"
                  dir={isArabic ? "rtl" : "ltr"}
                >
                  <div className="max-w-[580px]">
                    <h2 className="text-[26px] font-semibold leading-[1.08] tracking-[-0.035em] text-black/95 sm:text-[34px] lg:text-[42px]">
                      {slide.title}
                    </h2>

                    <p className="mt-6 text-[15px] font-normal leading-7 text-black/75 sm:text-[16px] sm:leading-8">
                      {slide.text}
                    </p>

                    <a
                      href={getCarouselButtonHref(slide.action)}
                      target={
                        isExternalCarouselAction(slide.action)
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        isExternalCarouselAction(slide.action)
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="mt-8 inline-flex min-w-[220px] items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-[13px] font-bold uppercase tracking-[0.08em] text-black transition hover:bg-black hover:text-white"
                    >
                      {slide.button}
                      <span aria-hidden="true" className="text-xl leading-none">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="bg-white px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div className="mx-auto max-w-[1480px]">
            <h2
              className="whitespace-nowrap text-center text-[clamp(24px,3.2vw,54px)] font-light leading-tight tracking-[-0.035em] text-black/80"
              dir={isArabic ? "rtl" : "ltr"}
            >
              {aboutAmh.titleStart}{" "}
              <strong className="font-semibold text-black">
                {aboutAmh.titleStrong}
              </strong>
            </h2>

            <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-6 lg:gap-8">
              {aboutAmh.items.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col items-center text-center"
                  dir={isArabic ? "rtl" : "ltr"}
                >
                  <span
                    className="block h-[74px] w-[74px] bg-[#d0b86a] lg:h-[86px] lg:w-[86px]"
                    style={{
                      WebkitMask: `url(${item.icon}) center / contain no-repeat`,
                      mask: `url(${item.icon}) center / contain no-repeat`,
                    }}
                    aria-hidden="true"
                  />

                  <h3 className="mt-7 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#d0b86a] lg:text-[23px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-[245px] text-[16px] leading-7 text-black/75">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 flex justify-center lg:mt-20">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-[250px] items-center justify-center gap-4 rounded-full border border-[#d0b86a] bg-black px-8 py-5 text-[15px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#d0b86a] hover:text-black"
              >
                {aboutAmh.button}
                <span aria-hidden="true" className="text-xl leading-none">
                  →
                </span>
              </a>
            </div>
          </div>
        </section>

        <section
          className="bg-[#f8f6ef] px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div className="mx-auto max-w-[1520px]">
            <div
              className="mx-auto max-w-[820px] text-center"
              dir={isArabic ? "rtl" : "ltr"}
            >
              <h2 className="text-[34px] font-light leading-[1.08] tracking-[-0.04em] text-black/80 sm:text-[44px] lg:text-[54px]">
                {productLines.titleLine1}{" "}
                <strong className="block font-semibold text-black">
                  {productLines.titleStrong}
                </strong>
              </h2>

              <p className="mx-auto mt-5 max-w-[740px] text-[17px] leading-8 text-black/70 sm:text-[19px]">
                {productLines.subtitle}
              </p>
            </div>

            <div className="relative mt-14 lg:mt-20">
              <button
                type="button"
                onClick={() => scrollProductLines("prev")}
                className="absolute left-0 top-[40%] z-20 flex h-12 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white/90 text-[34px] leading-none text-black shadow-sm transition hover:bg-[#d0b86a] hover:text-white"
                aria-label="Linha anterior"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() => scrollProductLines("next")}
                className="absolute right-0 top-[40%] z-20 flex h-12 w-10 -translate-y-1/2 translate-x-1/2 items-center justify-center bg-white/90 text-[34px] leading-none text-black shadow-sm transition hover:bg-[#d0b86a] hover:text-white"
                aria-label="Próxima linha"
              >
                ›
              </button>

              <div
                ref={productLinesCarouselRef}
                className="flex snap-x snap-mandatory gap-7 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                dir="ltr"
              >
                {productLines.lines.map((line) => (
                  <article
                    key={`${line.title}-${line.href}`}
                    className="min-w-[78%] snap-start sm:min-w-[44%] lg:min-w-[23.5%]"
                    dir={isArabic ? "rtl" : "ltr"}
                  >
                    <div className="overflow-hidden bg-white">
                      <div className="relative aspect-[1/1] overflow-hidden bg-white">
                        <img
                          src={line.image}
                          alt={line.alt}
                          className="h-full w-full object-cover"
                          draggable={false}
                        />
                      </div>
                    </div>

                    <div className="pt-6">
                      <h3 className="text-[25px] font-semibold leading-tight tracking-[-0.03em] text-black/85">
                        {line.title}
                      </h3>

                      <p
                        className="mt-3 text-[16px] leading-7 text-black/65"
                        style={{
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          minHeight: "84px",
                        }}
                      >
                        {line.text}
                      </p>

                      <a
                        href={line.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.12em] text-black transition hover:text-[#d0b86a]"
                      >
                        {productLines.button}
                        <span aria-hidden="true" className="text-xl leading-none">
                          →
                        </span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="bg-white px-6 py-14 sm:px-10 lg:px-16 lg:py-20"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div className="mx-auto grid max-w-[1520px] grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {footerCta.items.map((item) => (
              <article
                key={item.button}
                className="flex items-start gap-7"
                dir={isArabic ? "rtl" : "ltr"}
              >
                <span
                  className="mt-1 block h-[54px] w-[54px] shrink-0 bg-[#d0b86a] sm:h-[62px] sm:w-[62px]"
                  style={{
                    WebkitMask: `url(${item.icon}) center / contain no-repeat`,
                    mask: `url(${item.icon}) center / contain no-repeat`,
                  }}
                  aria-hidden="true"
                />

                <div>
                  <p className="max-w-[430px] text-[24px] font-normal leading-[1.22] tracking-[-0.035em] text-black/80 sm:text-[28px]">
                    {item.title}
                  </p>

                  <a
                    href={getFooterCtaHref(item.action)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-9 inline-flex items-center gap-3 text-[13px] font-extrabold uppercase tracking-[0.08em] text-black transition hover:text-[#d0b86a]"
                  >
                    {item.button}
                    <span aria-hidden="true" className="text-lg leading-none">
                      →
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="bg-white px-6 pb-8 sm:px-10 lg:px-16 lg:pb-10"
          style={{
            fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
          }}
        >
          <div className="mx-auto max-w-[1520px] border-t border-[#d0b86a]/70 pt-12 lg:pt-14">
            <div
              className="mx-auto flex w-full max-w-[780px] flex-col items-center text-center"
              dir={isArabic ? "rtl" : "ltr"}
            >
              <h2 className="text-[14px] font-extrabold uppercase tracking-[0.04em] text-black/80">
                {newsletter.title}
              </h2>

              <form
                className="mt-5 flex w-full flex-col items-center justify-center gap-3 sm:flex-row"
                onSubmit={(event) => event.preventDefault()}
              >
                <input
                  type="text"
                  name="name"
                  placeholder={newsletter.namePlaceholder}
                  className="h-11 w-full border border-black/70 bg-transparent px-4 text-[16px] text-black outline-none placeholder:text-black/35 focus:border-[#d0b86a] sm:max-w-[250px]"
                />

                <input
                  type="email"
                  name="email"
                  placeholder={newsletter.emailPlaceholder}
                  className="h-11 w-full border border-black/70 bg-transparent px-4 text-[16px] text-black outline-none placeholder:text-black/35 focus:border-[#d0b86a] sm:max-w-[250px]"
                />

                <button
                  type="submit"
                  className="h-11 min-w-[74px] rounded-full bg-black px-6 text-[14px] font-extrabold uppercase tracking-[0.04em] text-white transition hover:bg-[#d0b86a] hover:text-black"
                >
                  {newsletter.submit}
                </button>
              </form>

              <label className="mt-3 flex cursor-pointer items-center justify-center gap-3 text-[14px] text-black/75">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded-none border border-black/60 accent-[#d0b86a]"
                />
                <span>{newsletter.privacy}</span>
              </label>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}