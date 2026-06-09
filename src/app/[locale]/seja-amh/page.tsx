"use client";

import { FormEvent, use, useEffect, useMemo, useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { getLocale } from "@/lib/get-locale";

type LocalizedJoinAmhPageProps = {
  params: Promise<{ locale: string }>;
};

type OpportunityCard = {
  icon: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
};

type RepresentativeStep = {
  number: string;
  title: string;
  description: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

type JoinAmhCopy = {
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  privacy: string;
  button: string;
  whatsappMessage: string;
  opportunitiesHeading: string;
  opportunitiesSubheading: string;
  opportunitiesDescription: string;
  opportunityCards: OpportunityCard[];
  representativeHeading: string;
  representativeSubtitle: string;
  representativeButton: string;
  representativeWhatsappMessage: string;
  representativeSteps: RepresentativeStep[];
  faqHeading: string;
  faqSubtitle: string;
  faqItems: FaqItem[];
  previous: string;
  next: string;
};

const joinAmhCopies: Record<"pt-BR" | "en" | "ar", JoinAmhCopy> = {
  "pt-BR": {
    titleLine1: "Leve a AMH",
    titleLine2: "para o seu salão.",
    subtitle:
      "Preencha seus dados para conversar com nossa equipe sobre consultoria, representação e oportunidades comerciais.",
    namePlaceholder: "Nome completo",
    emailPlaceholder: "E-mail",
    phonePlaceholder: "Telefone",
    privacy: "Concordo com a Política de Privacidade",
    button: "Continuar",
    whatsappMessage:
      "Olá, vim do site e gostaria de saber mais sobre como ser AMH.",
    opportunitiesHeading: "Abra as portas para um novo começo.",
    opportunitiesSubheading:
      "A American Magic Hair conecta revendedores, salões e representantes a uma oportunidade comercial construída com produtos profissionais, suporte e presença em novos mercados.",
    opportunitiesDescription:
      "Descubra caminhos para crescer com a AMH no Brasil e também em frentes comerciais internacionais.",
    previous: "Anterior",
    next: "Próximo",
    opportunityCards: [
      {
        icon: "/Frame001.svg",
        titleLine1: "Revenda com",
        titleLine2: "potencial comercial",
        description:
          "Trabalhe com linhas capilares profissionais e home care pensadas para gerar recompra, relacionamento e novas oportunidades de faturamento.",
      },
      {
        icon: "/Frame002.svg",
        titleLine1: "Ganhos no",
        titleLine2: "seu ritmo",
        description:
          "Atue com liberdade comercial, ampliando sua presença com pedidos recorrentes, atendimento consultivo e crescimento progressivo.",
      },
      {
        icon: "/Frame003.svg",
        titleLine1: "Venda on-line",
        titleLine2: "e presencial",
        description:
          "A AMH apoia operações que integram atendimento físico, relacionamento digital e presença comercial em diferentes canais.",
      },
      {
        icon: "/Frame004.svg",
        titleLine1: "Expansão para",
        titleLine2: "salões e parceiros",
        description:
          "Leve a marca para salões, distribuidores e parceiros comerciais que buscam performance, cuidado capilar e apresentação premium.",
      },
      {
        icon: "/Frame005.svg",
        titleLine1: "Recompra e",
        titleLine2: "relacionamento",
        description:
          "Fortaleça conexões com clientes, profissionais e negócios que valorizam qualidade, reposição constante e confiança na marca.",
      },
      {
        icon: "/Frame006.svg",
        titleLine1: "Alcance nacional",
        titleLine2: "e internacional",
        description:
          "Construa sua trajetória com apoio comercial, posicionamento de marca e oportunidades para atuação no Brasil e em novos mercados.",
      },
    ],
    representativeHeading:
      "Comece a representar a AMH na sua região.",
    representativeSubtitle:
      "Dê os primeiros passos para abrir portas em salões, distribuidores e parceiros comerciais em cidades e regiões do Brasil.",
    representativeButton: "Quero representar a AMH",
    representativeWhatsappMessage:
      "Olá, vim do site e gostaria de saber mais sobre como ser representante comercial AMH.",
    representativeSteps: [
      {
        number: "1",
        title: "Fale com a AMH",
        description:
          "Envie seus dados e conte em qual cidade ou estado do Brasil deseja atuar como representante comercial da marca.",
      },
      {
        number: "2",
        title: "Defina a região",
        description:
          "Nossa equipe entende seu perfil, área de atuação, canais de venda e possibilidades comerciais para expansão.",
      },
      {
        number: "3",
        title: "Apresente a AMH",
        description:
          "Leve produtos profissionais, home care, kits e soluções capilares para salões, parceiros e novos pontos de venda.",
      },
      {
        number: "4",
        title: "Ative parceiros",
        description:
          "Construa relacionamento, gere recompra e desenvolva uma carteira comercial sólida dentro da sua região de atuação.",
      },
    ],
    faqHeading: "Tire suas dúvidas.",
    faqSubtitle:
      "Veja as principais respostas sobre representação comercial, revenda e expansão AMH.",
    faqItems: [
      {
        question: "Como faço para ser representante comercial AMH?",
        answer:
          "O primeiro passo é preencher o formulário da página ou falar com a equipe AMH pelo WhatsApp. A partir daí, avaliamos sua região, perfil comercial e possibilidades de atuação com salões, revendedores e parceiros.",
      },
      {
        question: "Qual é a diferença entre revendedor e representante comercial?",
        answer:
          "O revendedor atua principalmente na venda direta dos produtos. O representante comercial trabalha de forma mais estratégica, abrindo relacionamento com salões, distribuidores, parceiros e novos canais de venda em uma região definida.",
      },
      {
        question: "Preciso ter salão para representar a AMH?",
        answer:
          "Não. Ter experiência no mercado da beleza ajuda, mas não é obrigatório ter salão. O mais importante é ter perfil comercial, capacidade de relacionamento e interesse em desenvolver a marca na sua região.",
      },
      {
        question: "A representação comercial é exclusiva por cidade?",
        answer:
          "A exclusividade depende de análise comercial, potencial da região, histórico de atuação e alinhamento com a estratégia da AMH. Cada caso deve ser conversado diretamente com a equipe da marca.",
      },
      {
        question: "Quais produtos o representante pode apresentar?",
        answer:
          "O representante pode apresentar linhas profissionais, home care, kits e soluções capilares AMH, sempre respeitando o posicionamento comercial, a disponibilidade de produtos e os canais definidos pela marca.",
      },
      {
        question: "A AMH oferece suporte para representantes?",
        answer:
          "Sim. A proposta é trabalhar com orientação comercial, materiais de apoio, informações sobre produtos e direcionamento para que o representante consiga apresentar a marca com clareza e padrão profissional.",
      },
      {
        question: "Posso atuar com revendedores na minha região?",
        answer:
          "Sim. O representante pode desenvolver relacionamento com revendedores, salões e parceiros comerciais, ajudando a ampliar a presença da AMH e a recorrência de vendas em sua região.",
      },
      {
        question: "Como funciona a expansão internacional?",
        answer:
          "A expansão internacional é tratada separadamente, com análise de mercado, canais de distribuição, logística, regulamentação local e capacidade de operação. Interessados fora do Brasil devem falar diretamente com a equipe AMH.",
      },
      {
        question: "Preciso investir para começar?",
        answer:
          "As condições comerciais podem variar conforme o perfil de atuação, região, formato de parceria e estratégia definida com a AMH. O investimento inicial, quando houver, é informado durante o atendimento comercial.",
      },
      {
        question: "Como inicio uma conversa com a equipe AMH?",
        answer:
          "Preencha o formulário no topo da página ou clique no botão de WhatsApp. Informe sua cidade, estado, experiência comercial e se deseja atuar como revendedor, representante no Brasil ou parceiro para expansão internacional.",
      },
    ],
  },
  en: {
    titleLine1: "Bring AMH",
    titleLine2: "to your salon.",
    subtitle:
      "Fill in your details to talk to our team about consulting, representation and business opportunities.",
    namePlaceholder: "Full name",
    emailPlaceholder: "E-mail",
    phonePlaceholder: "Phone",
    privacy: "I agree with the Privacy Policy",
    button: "Continue",
    whatsappMessage:
      "Hello, I came from the website and would like to know more about joining AMH.",
    opportunitiesHeading: "Open the doors to a new beginning.",
    opportunitiesSubheading:
      "American Magic Hair connects resellers, salons and representatives to a business opportunity built on professional products, support and presence in new markets.",
    opportunitiesDescription:
      "Discover ways to grow with AMH in Brazil and also across international commercial fronts.",
    previous: "Previous",
    next: "Next",
    opportunityCards: [
      {
        icon: "/Frame001.svg",
        titleLine1: "Resell with",
        titleLine2: "commercial potential",
        description:
          "Work with professional haircare and home care lines designed to generate repeat purchases, relationships and new revenue opportunities.",
      },
      {
        icon: "/Frame002.svg",
        titleLine1: "Income at",
        titleLine2: "your pace",
        description:
          "Operate with commercial freedom, expanding your presence through recurring orders, consultative service and steady growth.",
      },
      {
        icon: "/Frame003.svg",
        titleLine1: "Online and",
        titleLine2: "in-person sales",
        description:
          "AMH supports operations that combine physical service, digital relationships and commercial presence across different channels.",
      },
      {
        icon: "/Frame004.svg",
        titleLine1: "Growth for",
        titleLine2: "salons and partners",
        description:
          "Take the brand to salons, distributors and business partners looking for performance, hair care and premium presentation.",
      },
      {
        icon: "/Frame005.svg",
        titleLine1: "Repeat business",
        titleLine2: "and loyalty",
        description:
          "Strengthen connections with clients, professionals and businesses that value quality, recurring replenishment and trust in the brand.",
      },
      {
        icon: "/Frame006.svg",
        titleLine1: "National and",
        titleLine2: "international reach",
        description:
          "Build your journey with commercial support, brand positioning and opportunities for operations in Brazil and new markets.",
      },
    ],
    representativeHeading:
      "Start representing AMH in your region.",
    representativeSubtitle:
      "Take the first steps to open doors with salons, distributors and business partners across cities and regions in Brazil.",
    representativeButton: "I want to represent AMH",
    representativeWhatsappMessage:
      "Hello, I came from the website and would like to know more about becoming an AMH commercial representative.",
    representativeSteps: [
      {
        number: "1",
        title: "Talk to AMH",
        description:
          "Send your details and tell us which city or state in Brazil you would like to serve as a commercial representative.",
      },
      {
        number: "2",
        title: "Define region",
        description:
          "Our team understands your profile, sales area, channels and commercial possibilities for expansion.",
      },
      {
        number: "3",
        title: "Present AMH",
        description:
          "Bring professional products, home care, kits and haircare solutions to salons, partners and new points of sale.",
      },
      {
        number: "4",
        title: "Activate partners",
        description:
          "Build relationships, generate repeat business and develop a solid commercial portfolio within your region.",
      },
    ],
    faqHeading: "Frequently asked questions.",
    faqSubtitle:
      "Find answers about commercial representation, reselling and AMH expansion.",
    faqItems: [
      {
        question: "How can I become an AMH commercial representative?",
        answer:
          "The first step is to fill out the form on this page or contact the AMH team via WhatsApp. We then review your region, commercial profile and opportunities with salons, resellers and partners.",
      },
      {
        question: "What is the difference between a reseller and a representative?",
        answer:
          "A reseller mainly works with direct product sales. A commercial representative acts more strategically, building relationships with salons, distributors, partners and new sales channels in a defined region.",
      },
      {
        question: "Do I need to own a salon to represent AMH?",
        answer:
          "No. Experience in the beauty market helps, but owning a salon is not required. The most important points are commercial profile, relationship building and interest in developing the brand locally.",
      },
      {
        question: "Is commercial representation exclusive by city?",
        answer:
          "Exclusivity depends on commercial analysis, regional potential, previous activity and alignment with AMH strategy. Each case must be discussed directly with the brand team.",
      },
      {
        question: "Which products can the representative present?",
        answer:
          "The representative can present AMH professional lines, home care, kits and haircare solutions, always respecting brand positioning, product availability and defined commercial channels.",
      },
      {
        question: "Does AMH provide support for representatives?",
        answer:
          "Yes. The goal is to provide commercial guidance, support materials, product information and direction so the representative can present the brand clearly and professionally.",
      },
      {
        question: "Can I work with resellers in my region?",
        answer:
          "Yes. The representative can develop relationships with resellers, salons and commercial partners, helping expand AMH presence and recurring sales in the region.",
      },
      {
        question: "How does international expansion work?",
        answer:
          "International expansion is handled separately, with market analysis, distribution channels, logistics, local regulation and operational capacity. Interested partners outside Brazil should contact AMH directly.",
      },
      {
        question: "Do I need to invest to get started?",
        answer:
          "Commercial conditions may vary depending on the profile, region, partnership format and strategy defined with AMH. Any initial investment, when applicable, is explained during the commercial conversation.",
      },
      {
        question: "How do I start a conversation with AMH?",
        answer:
          "Fill out the form at the top of the page or click the WhatsApp button. Share your city, state, commercial experience and whether you want to act as a reseller, representative in Brazil or international expansion partner.",
      },
    ],
  },
  ar: {
    titleLine1: "اجلب AMH",
    titleLine2: "إلى صالونك.",
    subtitle:
      "املأ بياناتك للتحدث مع فريقنا حول الاستشارة والتمثيل والفرص التجارية.",
    namePlaceholder: "الاسم الكامل",
    emailPlaceholder: "البريد الإلكتروني",
    phonePlaceholder: "الهاتف",
    privacy: "أوافق على سياسة الخصوصية",
    button: "متابعة",
    whatsappMessage:
      "مرحباً، جئت من الموقع وأرغب في معرفة المزيد حول الانضمام إلى AMH.",
    opportunitiesHeading: "افتح الأبواب لبداية جديدة.",
    opportunitiesSubheading:
      "تربط American Magic Hair البائعين والصالونات والممثلين بفرصة تجارية مبنية على منتجات احترافية ودعم وحضور في أسواق جديدة.",
    opportunitiesDescription:
      "اكتشف طرق النمو مع AMH في البرازيل وأيضاً في الجبهات التجارية الدولية.",
    previous: "السابق",
    next: "التالي",
    opportunityCards: [
      {
        icon: "/Frame001.svg",
        titleLine1: "إعادة بيع",
        titleLine2: "بقدرة تجارية",
        description:
          "اعمل مع خطوط احترافية للعناية بالشعر والعناية المنزلية مصممة لتوليد إعادة الشراء والعلاقات وفرص دخل جديدة.",
      },
      {
        icon: "/Frame002.svg",
        titleLine1: "أرباح حسب",
        titleLine2: "وتيرتك",
        description:
          "اعمل بحرية تجارية ووسّع حضورك من خلال الطلبات المتكررة والخدمة الاستشارية والنمو التدريجي.",
      },
      {
        icon: "/Frame003.svg",
        titleLine1: "بيع رقمي",
        titleLine2: "وحضوري",
        description:
          "تدعم AMH العمليات التي تجمع بين الخدمة الحضورية والعلاقة الرقمية والحضور التجاري عبر قنوات مختلفة.",
      },
      {
        icon: "/Frame004.svg",
        titleLine1: "توسع مع",
        titleLine2: "الصالونات والشركاء",
        description:
          "قدّم العلامة للصالونات والموزعين والشركاء التجاريين الباحثين عن الأداء والعناية بالشعر والعرض المتميز.",
      },
      {
        icon: "/Frame005.svg",
        titleLine1: "إعادة شراء",
        titleLine2: "وعلاقة مستمرة",
        description:
          "عزز علاقتك مع العملاء والمهنيين والشركات التي تقدّر الجودة وإعادة الشراء المستمرة والثقة في العلامة.",
      },
      {
        icon: "/Frame006.svg",
        titleLine1: "حضور محلي",
        titleLine2: "ودولي",
        description:
          "ابنِ مسيرتك مع دعم تجاري وتموضع للعلامة وفرص للعمل في البرازيل وأسواق جديدة.",
      },
    ],
    representativeHeading:
      "ابدأ تمثيل AMH في منطقتك.",
    representativeSubtitle:
      "اتخذ الخطوات الأولى لفتح الأبواب مع الصالونات والموزعين والشركاء التجاريين في مدن ومناطق البرازيل.",
    representativeButton: "أريد تمثيل AMH",
    representativeWhatsappMessage:
      "مرحباً، جئت من الموقع وأرغب في معرفة المزيد حول أن أصبح ممثلاً تجارياً لـ AMH.",
    representativeSteps: [
      {
        number: "1",
        title: "تواصل مع AMH",
        description:
          "أرسل بياناتك وأخبرنا بالمدينة أو الولاية داخل البرازيل التي ترغب في العمل فيها كممثل تجاري.",
      },
      {
        number: "2",
        title: "حدد المنطقة",
        description:
          "يفهم فريقنا ملفك التجاري ومنطقة عملك وقنوات البيع وإمكانات التوسع.",
      },
      {
        number: "3",
        title: "اعرض AMH",
        description:
          "قدّم المنتجات الاحترافية والعناية المنزلية والمجموعات وحلول الشعر للصالونات والشركاء ونقاط البيع الجديدة.",
      },
      {
        number: "4",
        title: "فعّل الشركاء",
        description:
          "ابنِ علاقات وحقق إعادة شراء وطوّر محفظة تجارية قوية داخل منطقة عملك.",
      },
    ],
    faqHeading: "أسئلة شائعة.",
    faqSubtitle:
      "إجابات رئيسية حول التمثيل التجاري وإعادة البيع والتوسع مع AMH.",
    faqItems: [
      {
        question: "كيف أصبح ممثلاً تجارياً لـ AMH؟",
        answer:
          "الخطوة الأولى هي تعبئة النموذج في هذه الصفحة أو التواصل مع فريق AMH عبر واتساب. بعد ذلك نقوم بتحليل منطقتك وملفك التجاري وفرص العمل مع الصالونات والبائعين والشركاء.",
      },
      {
        question: "ما الفرق بين البائع والممثل التجاري؟",
        answer:
          "البائع يركز غالباً على البيع المباشر للمنتجات. أما الممثل التجاري فيعمل بشكل استراتيجي أكثر، من خلال بناء علاقات مع الصالونات والموزعين والشركاء وقنوات البيع في منطقة محددة.",
      },
      {
        question: "هل يجب أن أمتلك صالوناً لتمثيل AMH؟",
        answer:
          "لا. الخبرة في سوق التجميل تساعد، لكنها ليست شرطاً. الأهم هو الملف التجاري، القدرة على بناء العلاقات والرغبة في تطوير العلامة داخل المنطقة.",
      },
      {
        question: "هل التمثيل التجاري حصري حسب المدينة؟",
        answer:
          "الحصرية تعتمد على تحليل تجاري، إمكانات المنطقة، تاريخ العمل ومدى توافقها مع استراتيجية AMH. تتم مناقشة كل حالة مباشرة مع فريق العلامة.",
      },
      {
        question: "ما المنتجات التي يمكن للممثل عرضها؟",
        answer:
          "يمكن للممثل عرض الخطوط الاحترافية والعناية المنزلية والمجموعات وحلول الشعر من AMH، مع احترام تموضع العلامة وتوفر المنتجات والقنوات التجارية المحددة.",
      },
      {
        question: "هل تقدم AMH دعماً للممثلين؟",
        answer:
          "نعم. الهدف هو تقديم توجيه تجاري ومواد دعم ومعلومات عن المنتجات حتى يتمكن الممثل من تقديم العلامة بوضوح وبمستوى احترافي.",
      },
      {
        question: "هل يمكنني العمل مع بائعين في منطقتي؟",
        answer:
          "نعم. يمكن للممثل تطوير علاقات مع البائعين والصالونات والشركاء التجاريين، مما يساعد على توسيع حضور AMH وتكرار المبيعات داخل المنطقة.",
      },
      {
        question: "كيف يعمل التوسع الدولي؟",
        answer:
          "يتم التعامل مع التوسع الدولي بشكل منفصل، من خلال تحليل السوق وقنوات التوزيع واللوجستيات والأنظمة المحلية والقدرة التشغيلية. على المهتمين خارج البرازيل التواصل مباشرة مع AMH.",
      },
      {
        question: "هل أحتاج إلى استثمار للبدء؟",
        answer:
          "قد تختلف الشروط التجارية حسب الملف والمنطقة ونوع الشراكة والاستراتيجية المحددة مع AMH. أي استثمار أولي، إن وجد، يتم توضيحه أثناء المحادثة التجارية.",
      },
      {
        question: "كيف أبدأ الحديث مع فريق AMH؟",
        answer:
          "املأ النموذج أعلى الصفحة أو اضغط على زر واتساب. أخبرنا بمدينتك وولايتك وخبرتك التجارية وما إذا كنت ترغب في العمل كبائع أو ممثل داخل البرازيل أو شريك للتوسع الدولي.",
      },
    ],
  },
};

function getJoinAmhCopy(locale: string): JoinAmhCopy {
  if (locale.startsWith("ar")) return joinAmhCopies.ar;
  if (locale.startsWith("en")) return joinAmhCopies.en;
  return joinAmhCopies["pt-BR"];
}

export default function LocalizedJoinAmhPage({
  params,
}: LocalizedJoinAmhPageProps) {
  const { locale } = use(params);
  const currentLocale = getLocale(locale);
  const copy = getJoinAmhCopy(currentLocale);
  const isArabic = currentLocale.startsWith("ar");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [currentPage, setCurrentPage] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    const updateCardsPerPage = () => {
      if (window.innerWidth < 768) {
        setCardsPerPage(1);
      } else if (window.innerWidth < 1200) {
        setCardsPerPage(2);
      } else {
        setCardsPerPage(3);
      }
    };

    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);
    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  const totalPages = Math.ceil(copy.opportunityCards.length / cardsPerPage);

  useEffect(() => {
    setCurrentPage((previous) => Math.min(previous, totalPages - 1));
  }, [totalPages]);

  const currentCards = useMemo(() => {
    const start = currentPage * cardsPerPage;
    return copy.opportunityCards.slice(start, start + cardsPerPage);
  }, [copy.opportunityCards, currentPage, cardsPerPage]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const labels = {
      name: currentLocale.startsWith("en")
        ? "Name"
        : currentLocale.startsWith("ar")
          ? "الاسم"
          : "Nome",
      email: currentLocale.startsWith("en")
        ? "E-mail"
        : currentLocale.startsWith("ar")
          ? "البريد الإلكتروني"
          : "E-mail",
      phone: currentLocale.startsWith("en")
        ? "Phone"
        : currentLocale.startsWith("ar")
          ? "الهاتف"
          : "Telefone",
    };

    const message = [
      copy.whatsappMessage,
      name ? `${labels.name}: ${name}` : "",
      email ? `${labels.email}: ${email}` : "",
      phone ? `${labels.phone}: ${phone}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/5535999307836?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <SiteShell locale={currentLocale}>
      <main className="bg-white" data-locale={currentLocale}>
        <section className="relative overflow-hidden bg-white lg:min-h-[635px]">
          <div className="hidden lg:block">
            <div className="absolute inset-y-0 right-0 z-10 h-full w-[72%] overflow-hidden">
              <img
                src="/sejaamh.png"
                alt="American Magic Hair"
                className="h-full w-full object-cover object-center"
                draggable={false}
              />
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
                className="w-full max-w-[560px] px-10 pb-10 pt-10 sm:px-14 lg:px-0"
                style={{
                  marginLeft: "4.1vw",
                  marginRight: "auto",
                  direction: "ltr",
                  textAlign: "left",
                  fontFamily:
                    "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
                }}
              >
                <h1 className="max-w-[470px] text-[34px] font-semibold leading-[1.06] tracking-[-0.045em] text-black/80 sm:text-[40px] lg:text-[48px]">
                  <span
                    className="block"
                    style={{
                      direction: isArabic ? "rtl" : "ltr",
                      textAlign: "left",
                      unicodeBidi: "plaintext",
                    }}
                  >
                    {copy.titleLine1}
                  </span>
                  <span
                    className="block"
                    style={{
                      direction: isArabic ? "rtl" : "ltr",
                      textAlign: "left",
                      unicodeBidi: "plaintext",
                    }}
                  >
                    {copy.titleLine2}
                  </span>
                </h1>

                <p
                  className="mt-5 max-w-[470px] text-[14px] font-normal leading-7 text-black/68 sm:text-[15px]"
                  style={{
                    direction: isArabic ? "rtl" : "ltr",
                    textAlign: "left",
                    unicodeBidi: "plaintext",
                  }}
                >
                  {copy.subtitle}
                </p>

                <form
                  className="mt-8 max-w-[620px]"
                  onSubmit={handleSubmit}
                  dir={isArabic ? "rtl" : "ltr"}
                >
                  <div className="grid grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      name="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder={copy.namePlaceholder}
                      required
                      className="h-[44px] min-w-0 border border-black/70 bg-white px-3 text-[12px] font-semibold uppercase tracking-[0.03em] text-black outline-none placeholder:text-black/45 focus:border-[#d0b86a]"
                    />

                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder={copy.emailPlaceholder}
                      required
                      className="h-[44px] min-w-0 border border-black/70 bg-white px-3 text-[12px] font-semibold uppercase tracking-[0.03em] text-black outline-none placeholder:text-black/45 focus:border-[#d0b86a]"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder={copy.phonePlaceholder}
                      required
                      className="h-[44px] min-w-0 border border-black/70 bg-white px-3 text-[12px] font-semibold uppercase tracking-[0.03em] text-black outline-none placeholder:text-black/45 focus:border-[#d0b86a]"
                    />
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <label className="flex cursor-pointer items-center gap-3 text-[13px] text-black/75">
                      <input
                        type="checkbox"
                        required
                        className="h-4 w-4 rounded-none border border-black/60 accent-[#d0b86a]"
                      />
                      <span>{copy.privacy}</span>
                    </label>

                    <button
                      type="submit"
                      className="inline-flex min-w-[170px] items-center justify-center gap-3 rounded-full border border-[#d0b86a] bg-black px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#d0b86a] hover:text-black"
                    >
                      {copy.button}
                      <span aria-hidden="true" className="text-base leading-none">
                        →
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="lg:hidden">
            <div className="relative h-[240px] overflow-hidden bg-white sm:h-[300px]">
              <div className="absolute inset-y-0 right-0 z-10 h-full w-[72%] overflow-hidden">
                <img
                  src="/sejaamh.png"
                  alt="American Magic Hair"
                  className="h-full w-full object-cover object-center"
                  draggable={false}
                />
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
                  <h1 className="text-[clamp(17px,4.6vw,27px)] font-semibold leading-[1.04] tracking-[-0.045em] text-black/80">
                    <span
                      className="block"
                      style={{
                        direction: isArabic ? "rtl" : "ltr",
                        textAlign: "left",
                        unicodeBidi: "plaintext",
                      }}
                    >
                      {copy.titleLine1}
                    </span>
                    <span
                      className="block"
                      style={{
                        direction: isArabic ? "rtl" : "ltr",
                        textAlign: "left",
                        unicodeBidi: "plaintext",
                      }}
                    >
                      {copy.titleLine2}
                    </span>
                  </h1>
                </div>
              </div>
            </div>

            <div
              className="bg-white px-6 py-8 sm:px-10"
              style={{
                fontFamily:
                  "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
              }}
              dir={isArabic ? "rtl" : "ltr"}
            >
              <p className="max-w-[520px] text-[14px] leading-7 text-black/68">
                {copy.subtitle}
              </p>

              <form className="mt-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={copy.namePlaceholder}
                    required
                    className="h-[44px] border border-black/70 bg-white px-3 text-[12px] font-semibold uppercase tracking-[0.03em] text-black outline-none placeholder:text-black/45 focus:border-[#d0b86a]"
                  />

                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={copy.emailPlaceholder}
                    required
                    className="h-[44px] border border-black/70 bg-white px-3 text-[12px] font-semibold uppercase tracking-[0.03em] text-black outline-none placeholder:text-black/45 focus:border-[#d0b86a]"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder={copy.phonePlaceholder}
                    required
                    className="h-[44px] border border-black/70 bg-white px-3 text-[12px] font-semibold uppercase tracking-[0.03em] text-black outline-none placeholder:text-black/45 focus:border-[#d0b86a]"
                  />
                </div>

                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <label className="flex cursor-pointer items-center gap-3 text-[13px] text-black/75">
                    <input
                      type="checkbox"
                      required
                      className="h-4 w-4 rounded-none border border-black/60 accent-[#d0b86a]"
                    />
                    <span>{copy.privacy}</span>
                  </label>

                  <button
                    type="submit"
                    className="inline-flex min-w-[160px] items-center justify-center gap-3 rounded-full border border-[#d0b86a] bg-black px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#d0b86a] hover:text-black"
                  >
                    {copy.button}
                    <span aria-hidden="true" className="text-base leading-none">
                      →
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        <section className="bg-[#f5f3ee] py-14 sm:py-16 lg:py-20">
          <div className="mx-auto w-full max-w-[1414px] px-6 sm:px-10 lg:px-14">
            <div className="mx-auto max-w-[980px] text-center">
              <h2 className="text-[34px] font-normal leading-[1.05] tracking-[-0.04em] text-[#1f1f1f] sm:text-[44px] lg:text-[56px]">
                {copy.opportunitiesHeading}
              </h2>

              <p className="mt-5 text-[16px] leading-8 text-[#3d355d]/88 sm:text-[18px]">
                {copy.opportunitiesSubheading}
              </p>

              <p className="mx-auto mt-3 max-w-[900px] text-[14px] leading-7 text-[#3d355d]/70 sm:text-[16px]">
                {copy.opportunitiesDescription}
              </p>
            </div>

            <div className="mt-10 lg:mt-12">
              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  aria-label={copy.previous}
                  onClick={() => setCurrentPage((previous) => Math.max(previous - 1, 0))}
                  disabled={currentPage === 0}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d0b86a] bg-white text-[20px] text-[#2a2a2a] transition hover:bg-[#d0b86a] hover:text-black disabled:cursor-not-allowed disabled:opacity-35"
                >
                  ←
                </button>

                <div className="flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={`page-${index}`}
                      type="button"
                      aria-label={`${copy.next} ${index + 1}`}
                      onClick={() => setCurrentPage(index)}
                      className={`h-[4px] rounded-full transition-all ${
                        currentPage === index
                          ? "w-12 bg-[#d0b86a]"
                          : "w-7 bg-[#d0b86a]/35"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  aria-label={copy.next}
                  onClick={() =>
                    setCurrentPage((previous) => Math.min(previous + 1, totalPages - 1))
                  }
                  disabled={currentPage === totalPages - 1}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d0b86a] bg-white text-[20px] text-[#2a2a2a] transition hover:bg-[#d0b86a] hover:text-black disabled:cursor-not-allowed disabled:opacity-35"
                >
                  →
                </button>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {currentCards.map((card) => (
                  <article
                    key={card.titleLine1 + card.titleLine2}
                    className="h-[232px] bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.055)] sm:p-7"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={card.icon}
                        alt=""
                        aria-hidden="true"
                        className="mt-0.5 h-[40px] w-[40px] flex-shrink-0"
                        style={{
                          filter:
                            "brightness(0) saturate(100%) invert(71%) sepia(21%) saturate(700%) hue-rotate(7deg) brightness(89%) contrast(89%)",
                        }}
                      />

                      <h3 className="max-w-[250px] text-[22px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#2a2a2a]">
                        <span className="block">{card.titleLine1}</span>
                        <span className="block">{card.titleLine2}</span>
                      </h3>
                    </div>

                    <p className="mt-4 text-[14px] leading-7 text-[#3d355d]/78 sm:text-[15px]">
                      {card.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-white">
          <div className="mx-auto grid min-h-[540px] w-full max-w-[1510px] grid-cols-1 lg:grid-cols-[43%_57%]">
            <div className="relative min-h-[360px] overflow-hidden lg:min-h-[540px]">
              <img
                src="/lider.png"
                alt="Representante comercial AMH"
                className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-full object-contain object-bottom"
                draggable={false}
              />
            </div>

            <div
              className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-12 lg:py-14"
              dir={isArabic ? "rtl" : "ltr"}
              style={{
                fontFamily:
                  "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
              }}
            >
              <h2 className="max-w-[780px] text-[34px] font-normal leading-[1.05] tracking-[-0.045em] text-[#2a2a2a] sm:text-[44px] lg:text-[54px]">
                {copy.representativeHeading}
              </h2>

              <p className="mt-5 max-w-[760px] text-[16px] leading-8 text-[#2a2a2a]/78 lg:text-[18px]">
                {copy.representativeSubtitle}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
                {copy.representativeSteps.map((step) => (
                  <article key={step.number} className="max-w-[230px]">
                    <strong className="block text-[94px] font-black leading-none tracking-[-0.085em] text-[#1f1f1f] lg:text-[116px]">
                      {step.number}
                    </strong>

                    <h3 className="mt-4 whitespace-nowrap text-[16px] font-extrabold leading-none text-[#1f1f1f] lg:text-[17px]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-[14px] leading-7 text-[#2a2a2a]/76 lg:text-[15px]">
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>

              <a
                href={`https://wa.me/5535999307836?text=${encodeURIComponent(
                  copy.representativeWhatsappMessage,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex w-fit items-center justify-center gap-3 rounded-full bg-[#1f1f1f] px-9 py-4 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#d0b86a] hover:text-black"
              >
                {copy.representativeButton}
                <span aria-hidden="true" className="text-lg leading-none">
                  →
                </span>
              </a>
            </div>
          </div>
        </section>


        <section className="bg-[#f5f3ee] py-14 sm:py-16 lg:py-20">
          <div
            className="mx-auto w-full max-w-[1180px] px-6 sm:px-10"
            dir={isArabic ? "rtl" : "ltr"}
            style={{
              fontFamily:
                "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
            }}
          >
            <div className="mx-auto max-w-[780px] text-center">
              <h2 className="text-[36px] font-normal leading-[1.06] tracking-[-0.045em] text-[#2a2a2a] sm:text-[46px] lg:text-[56px]">
                {copy.faqHeading}
              </h2>

              <p className="mt-4 text-[16px] leading-7 text-[#2a2a2a]/70 sm:text-[18px]">
                {copy.faqSubtitle}
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-[920px] space-y-3">
              {copy.faqItems.map((item, index) => {
                const isOpen = openFaqIndex === index;

                return (
                  <article key={item.question} className="bg-white">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqIndex((current) =>
                          current === index ? -1 : index,
                        )
                      }
                      className={[
                        "flex w-full items-center justify-between gap-5 px-6 py-5 text-left transition sm:px-8",
                        isOpen
                          ? "bg-[#1f1f1f] text-white"
                          : "bg-white text-[#2a2a2a] hover:bg-[#d0b86a]/12",
                      ].join(" ")}
                    >
                      <span className="text-[18px] font-bold leading-6 sm:text-[21px]">
                        {item.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={[
                          "shrink-0 text-[22px] leading-none transition-transform",
                          isOpen ? "rotate-180 text-[#d0b86a]" : "text-[#1f1f1f]",
                        ].join(" ")}
                      >
                        ⌄
                      </span>
                    </button>

                    {isOpen ? (
                      <div className="px-6 py-6 sm:px-8">
                        <p className="text-[15px] leading-8 text-[#2a2a2a]/76 sm:text-[16px]">
                          {item.answer}
                        </p>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
