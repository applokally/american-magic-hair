import { SiteShell } from "@/components/SiteShell";
import { getLocale } from "@/lib/get-locale";

type LocalizedLegalPageProps = {
  params: Promise<{ locale: string }>;
};

type Locale = "pt-BR" | "en" | "ar";

type LegalSection = {
  title: string;
  paragraphs: string[];
};

type LegalCopy = {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdate: string;
  sections: LegalSection[];
  contactTitle: string;
  contactText: string;
  whatsappLabel: string;
  secondaryLabel: string;
  secondaryHref: string;
};

const whatsappHref =
  "https://wa.me/553599307836?text=Ol%C3%A1%2C%20vim%20do%20site%20e%20gostaria%20de%20falar%20com%20a%20American%20Magic%20Hair.";

const legalCopies: Record<Locale, LegalCopy> = {
  "pt-BR": {
    eyebrow: "American Magic Hair",
    title: "Política de Cookies",
    description:
      "Esta página explica como a American Magic Hair pode utilizar cookies e tecnologias semelhantes para melhorar a navegação, compreender preferências e otimizar seus canais digitais.",
    lastUpdate: "Última atualização: 2026",
    sections: [
      {
        title: "1. O que são cookies",
        paragraphs: [
          "Cookies são pequenos arquivos armazenados no navegador ou dispositivo do usuário quando um site é acessado. Eles ajudam o site a reconhecer preferências, melhorar a experiência, medir desempenho e manter determinadas funcionalidades.",
        ],
      },
      {
        title: "2. Como usamos cookies",
        paragraphs: [
          "Podemos utilizar cookies para lembrar preferências de idioma, melhorar a navegação, entender páginas mais acessadas, avaliar a performance de campanhas, proteger o site e tornar a experiência mais relevante.",
          "Os cookies também podem auxiliar na integração com recursos externos, como links de WhatsApp, redes sociais, loja online, vídeos incorporados ou ferramentas de análise.",
        ],
      },
      {
        title: "3. Tipos de cookies",
        paragraphs: [
          "Cookies necessários: ajudam o site a funcionar corretamente, garantindo navegação, segurança e carregamento de recursos essenciais.",
          "Cookies de desempenho: permitem compreender como os visitantes usam o site, quais páginas são mais acessadas e como melhorar a experiência.",
          "Cookies funcionais: podem lembrar preferências como idioma, região ou escolhas anteriores de navegação.",
          "Cookies de terceiros: podem ser definidos por serviços externos acessados a partir do site, como redes sociais, loja online, plataformas de vídeo ou ferramentas de comunicação.",
        ],
      },
      {
        title: "4. Gestão de cookies",
        paragraphs: [
          "O usuário pode bloquear, apagar ou gerenciar cookies diretamente nas configurações do navegador. A desativação de alguns cookies pode impactar funcionalidades, preferências ou a forma como determinados recursos são exibidos.",
        ],
      },
      {
        title: "5. Links e serviços externos",
        paragraphs: [
          "Ao clicar em links para loja online, WhatsApp, Instagram, TikTok, YouTube, Facebook ou outros serviços, o usuário poderá ser direcionado para ambientes externos que possuem políticas próprias de cookies e privacidade.",
        ],
      },
      {
        title: "6. Alterações nesta política",
        paragraphs: [
          "Esta Política de Cookies pode ser atualizada para refletir mudanças no site, novas ferramentas, ajustes técnicos ou requisitos legais. A versão vigente estará sempre disponível nesta página.",
        ],
      },
    ],
    contactTitle: "Dúvidas sobre cookies",
    contactText:
      "Para dúvidas sobre cookies, privacidade ou configurações relacionadas ao site, fale com a American Magic Hair pelo canal oficial.",
    whatsappLabel: "Falar com a AMH",
    secondaryLabel: "Ver Política de Privacidade",
    secondaryHref: "/pt-BR/privacidade",
  },
  en: {
    eyebrow: "American Magic Hair",
    title: "Cookie Policy",
    description:
      "This page explains how American Magic Hair may use cookies and similar technologies to improve browsing, understand preferences and optimize its digital channels.",
    lastUpdate: "Last updated: 2026",
    sections: [
      {
        title: "1. What cookies are",
        paragraphs: [
          "Cookies are small files stored in the user's browser or device when a website is accessed. They help the website recognize preferences, improve the experience, measure performance and maintain certain features.",
        ],
      },
      {
        title: "2. How we use cookies",
        paragraphs: [
          "We may use cookies to remember language preferences, improve browsing, understand the most accessed pages, evaluate campaign performance, protect the website and make the experience more relevant.",
          "Cookies may also support integration with external resources, such as WhatsApp links, social networks, online store, embedded videos or analytics tools.",
        ],
      },
      {
        title: "3. Types of cookies",
        paragraphs: [
          "Necessary cookies: help the website work properly, ensuring browsing, security and loading of essential resources.",
          "Performance cookies: help understand how visitors use the website, which pages are most accessed and how to improve the experience.",
          "Functional cookies: may remember preferences such as language, region or previous browsing choices.",
          "Third-party cookies: may be set by external services accessed from the website, such as social networks, online store, video platforms or communication tools.",
        ],
      },
      {
        title: "4. Cookie management",
        paragraphs: [
          "Users may block, delete or manage cookies directly in their browser settings. Disabling some cookies may affect features, preferences or how certain resources are displayed.",
        ],
      },
      {
        title: "5. External links and services",
        paragraphs: [
          "When clicking links to the online store, WhatsApp, Instagram, TikTok, YouTube, Facebook or other services, users may be directed to external environments that have their own cookie and privacy policies.",
        ],
      },
      {
        title: "6. Changes to this policy",
        paragraphs: [
          "This Cookie Policy may be updated to reflect website changes, new tools, technical adjustments or legal requirements. The current version will always be available on this page.",
        ],
      },
    ],
    contactTitle: "Cookie questions",
    contactText:
      "For questions about cookies, privacy or settings related to the website, contact American Magic Hair through the official channel.",
    whatsappLabel: "Talk to AMH",
    secondaryLabel: "View Privacy Policy",
    secondaryHref: "/en/privacidade",
  },
  ar: {
    eyebrow: "American Magic Hair",
    title: "سياسة ملفات تعريف الارتباط",
    description:
      "توضح هذه الصفحة كيف يمكن لـ American Magic Hair استخدام ملفات تعريف الارتباط والتقنيات المشابهة لتحسين التصفح وفهم التفضيلات وتحسين قنواتها الرقمية.",
    lastUpdate: "آخر تحديث: 2026",
    sections: [
      {
        title: "1. ما هي ملفات تعريف الارتباط",
        paragraphs: [
          "ملفات تعريف الارتباط هي ملفات صغيرة يتم تخزينها في متصفح المستخدم أو جهازه عند الوصول إلى موقع إلكتروني. تساعد الموقع على التعرف على التفضيلات وتحسين التجربة وقياس الأداء والحفاظ على بعض الوظائف.",
        ],
      },
      {
        title: "2. كيف نستخدم ملفات تعريف الارتباط",
        paragraphs: [
          "قد نستخدم ملفات تعريف الارتباط لتذكر تفضيلات اللغة وتحسين التصفح وفهم الصفحات الأكثر زيارة وتقييم أداء الحملات وحماية الموقع وجعل التجربة أكثر ملاءمة.",
          "قد تساعد ملفات تعريف الارتباط أيضاً في التكامل مع الموارد الخارجية، مثل روابط واتساب والشبكات الاجتماعية والمتجر الإلكتروني والفيديوهات المدمجة أو أدوات التحليل.",
        ],
      },
      {
        title: "3. أنواع ملفات تعريف الارتباط",
        paragraphs: [
          "ملفات تعريف الارتباط الضرورية: تساعد الموقع على العمل بشكل صحيح، بما في ذلك التصفح والأمان وتحميل الموارد الأساسية.",
          "ملفات الأداء: تساعد على فهم كيفية استخدام الزوار للموقع والصفحات الأكثر زيارة وكيفية تحسين التجربة.",
          "الملفات الوظيفية: قد تحفظ تفضيلات مثل اللغة أو المنطقة أو اختيارات التصفح السابقة.",
          "ملفات الطرف الثالث: قد يتم تعيينها بواسطة خدمات خارجية يتم الوصول إليها من الموقع، مثل الشبكات الاجتماعية والمتجر الإلكتروني ومنصات الفيديو أو أدوات الاتصال.",
        ],
      },
      {
        title: "4. إدارة ملفات تعريف الارتباط",
        paragraphs: [
          "يمكن للمستخدم حظر ملفات تعريف الارتباط أو حذفها أو إدارتها مباشرة من إعدادات المتصفح. قد يؤثر تعطيل بعض الملفات على الوظائف أو التفضيلات أو طريقة عرض بعض الموارد.",
        ],
      },
      {
        title: "5. الروابط والخدمات الخارجية",
        paragraphs: [
          "عند النقر على روابط المتجر الإلكتروني أو واتساب أو إنستغرام أو تيك توك أو يوتيوب أو فيسبوك أو خدمات أخرى، قد يتم توجيه المستخدم إلى بيئات خارجية لها سياسات خاصة بملفات تعريف الارتباط والخصوصية.",
        ],
      },
      {
        title: "6. التغييرات على هذه السياسة",
        paragraphs: [
          "قد يتم تحديث سياسة ملفات تعريف الارتباط هذه لتعكس تغييرات الموقع أو أدوات جديدة أو تعديلات تقنية أو متطلبات قانونية. ستظل النسخة الحالية متاحة دائماً في هذه الصفحة.",
        ],
      },
    ],
    contactTitle: "أسئلة حول ملفات تعريف الارتباط",
    contactText:
      "للاستفسارات حول ملفات تعريف الارتباط أو الخصوصية أو الإعدادات المتعلقة بالموقع، تواصل مع American Magic Hair عبر القناة الرسمية.",
    whatsappLabel: "تواصل مع AMH",
    secondaryLabel: "عرض سياسة الخصوصية",
    secondaryHref: "/ar/privacidade",
  },
};
function LegalPageContent({ copy, locale }: { copy: LegalCopy; locale: Locale }) {
  const isArabic = locale === "ar";

  return (
    <SiteShell locale={locale}>
      <main
        className="bg-white"
        dir={isArabic ? "rtl" : "ltr"}
        style={{
          fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
        }}
      >
        <section className="border-b border-[#d0b86a]/45 bg-[#f8f6ef] px-6 py-14 sm:px-10 lg:px-16 lg:py-18">
          <div className="mx-auto max-w-[1040px] text-center">
            <p className="text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#d0b86a]">
              {copy.eyebrow}
            </p>

            <h1 className="mx-auto mt-5 max-w-[900px] text-[38px] font-semibold leading-[1.05] tracking-[-0.04em] text-black/85 sm:text-[54px] lg:text-[68px]">
              {copy.title}
            </h1>

            <p className="mx-auto mt-6 max-w-[860px] text-[18px] leading-8 text-black/68">
              {copy.description}
            </p>

            <p className="mt-7 text-[12px] font-semibold uppercase tracking-[0.1em] text-black/45">
              {copy.lastUpdate}
            </p>
          </div>
        </section>

        <section className="px-6 py-14 sm:px-10 lg:px-16 lg:py-18">
          <div className="mx-auto max-w-[980px]">
            <div className="space-y-12">
              {copy.sections.map((section) => (
                <section
                  key={section.title}
                  className="border-b border-[#d0b86a]/28 pb-10 last:border-b-0 last:pb-0"
                >
                  <h2 className="text-[24px] font-semibold leading-tight tracking-[-0.025em] text-black/88 sm:text-[28px]">
                    {section.title}
                  </h2>

                  <div className="mt-5 space-y-5 text-[17px] leading-8 text-black/68">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-14 border-t border-[#d0b86a]/45 pt-10 text-center">
              <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-black/88">
                {copy.contactTitle}
              </h2>

              <p className="mx-auto mt-4 max-w-[760px] text-[17px] leading-8 text-black/66">
                {copy.contactText}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-[13px] font-extrabold uppercase tracking-[0.08em]">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-black transition hover:text-[#d0b86a]"
                >
                  {copy.whatsappLabel}
                  <span aria-hidden="true" className="text-lg leading-none">
                    →
                  </span>
                </a>

                <a
                  href={copy.secondaryHref}
                  className="inline-flex items-center gap-3 text-black transition hover:text-[#d0b86a]"
                >
                  {copy.secondaryLabel}
                  <span aria-hidden="true" className="text-lg leading-none">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

export default async function CookiesPage({ params }: LocalizedLegalPageProps) {
  const { locale } = await params;
  const currentLocale = getLocale(locale);
  const copy = legalCopies[currentLocale];

  return <LegalPageContent copy={copy} locale={currentLocale} />;
}
