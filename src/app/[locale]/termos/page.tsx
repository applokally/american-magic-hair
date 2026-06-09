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
    title: "Termos de Uso",
    description:
      "Estes termos orientam o uso do site institucional da American Magic Hair, incluindo páginas de conteúdo, links comerciais, formulários, direcionamentos para loja online e canais oficiais de contato.",
    lastUpdate: "Última atualização: 2026",
    sections: [
      {
        title: "1. Aceitação dos termos",
        paragraphs: [
          "Ao acessar este site, o usuário declara estar ciente destes Termos de Uso e concorda em utilizar as páginas, conteúdos e links oficiais de forma adequada, lícita e responsável.",
        ],
      },
      {
        title: "2. Conteúdo institucional",
        paragraphs: [
          "As informações disponibilizadas no site têm finalidade institucional, comercial e informativa. A American Magic Hair pode atualizar textos, imagens, links, produtos, campanhas e páginas a qualquer momento, sem aviso prévio.",
          "Descrições de produtos, linhas, oportunidades comerciais e expansão podem ser complementadas por canais oficiais, loja online, atendimento ou representantes autorizados.",
        ],
      },
      {
        title: "3. Loja online e serviços externos",
        paragraphs: [
          "O site pode direcionar o usuário para loja online, WhatsApp, redes sociais, vídeos ou plataformas de terceiros. Esses ambientes possuem regras, termos, políticas de privacidade, pagamentos e condições próprias.",
          "A American Magic Hair recomenda que o usuário leia os termos de cada ambiente externo antes de realizar compras, enviar informações ou contratar serviços.",
        ],
      },
      {
        title: "4. Uso permitido",
        paragraphs: [
          "O usuário deve utilizar o site de forma ética, sem tentar comprometer a segurança, copiar conteúdos indevidamente, inserir dados falsos, prejudicar terceiros ou utilizar a marca de forma não autorizada.",
        ],
      },
      {
        title: "5. Propriedade intelectual",
        paragraphs: [
          "Marcas, nomes, textos, imagens, vídeos, identidade visual, elementos gráficos, materiais e demais conteúdos relacionados à American Magic Hair pertencem à marca ou a seus respectivos titulares, sendo vedado o uso sem autorização.",
        ],
      },
      {
        title: "6. Limitação de responsabilidade",
        paragraphs: [
          "A American Magic Hair busca manter informações corretas e atualizadas, mas não garante ausência total de erros, indisponibilidades, interrupções ou alterações em links externos, plataformas de terceiros ou serviços fora do controle direto da marca.",
        ],
      },
      {
        title: "7. Alterações dos termos",
        paragraphs: [
          "Estes Termos de Uso podem ser atualizados para refletir mudanças no site, canais, serviços, legislação ou estratégia institucional. A versão vigente estará sempre disponível nesta página.",
        ],
      },
    ],
    contactTitle: "Dúvidas sobre os termos",
    contactText:
      "Para dúvidas sobre o uso do site, links oficiais, produtos, representação ou contato comercial, fale com a American Magic Hair pelo canal oficial.",
    whatsappLabel: "Falar com a AMH",
    secondaryLabel: "Ver Política de Privacidade",
    secondaryHref: "/pt-BR/privacidade",
  },
  en: {
    eyebrow: "American Magic Hair",
    title: "Terms of Use",
    description:
      "These terms guide the use of the American Magic Hair institutional website, including content pages, commercial links, forms, online store directions and official contact channels.",
    lastUpdate: "Last updated: 2026",
    sections: [
      {
        title: "1. Acceptance of terms",
        paragraphs: [
          "By accessing this website, users acknowledge these Terms of Use and agree to use the pages, content and official links in an appropriate, lawful and responsible manner.",
        ],
      },
      {
        title: "2. Institutional content",
        paragraphs: [
          "The information available on the website has institutional, commercial and informational purposes. American Magic Hair may update texts, images, links, products, campaigns and pages at any time without prior notice.",
          "Descriptions of products, lines, commercial opportunities and expansion may be complemented by official channels, the online store, support or authorized representatives.",
        ],
      },
      {
        title: "3. Online store and external services",
        paragraphs: [
          "The website may direct users to the online store, WhatsApp, social networks, videos or third-party platforms. These environments have their own rules, terms, privacy policies, payment methods and conditions.",
          "American Magic Hair recommends that users read the terms of each external environment before making purchases, submitting information or contracting services.",
        ],
      },
      {
        title: "4. Permitted use",
        paragraphs: [
          "Users must use the website ethically, without attempting to compromise security, improperly copy content, submit false data, harm third parties or use the brand without authorization.",
        ],
      },
      {
        title: "5. Intellectual property",
        paragraphs: [
          "Brands, names, texts, images, videos, visual identity, graphic elements, materials and other content related to American Magic Hair belong to the brand or their respective owners and may not be used without authorization.",
        ],
      },
      {
        title: "6. Limitation of liability",
        paragraphs: [
          "American Magic Hair seeks to keep information correct and updated, but does not guarantee the complete absence of errors, unavailability, interruptions or changes in external links, third-party platforms or services outside the brand's direct control.",
        ],
      },
      {
        title: "7. Changes to the terms",
        paragraphs: [
          "These Terms of Use may be updated to reflect changes to the website, channels, services, legislation or institutional strategy. The current version will always be available on this page.",
        ],
      },
    ],
    contactTitle: "Questions about the terms",
    contactText:
      "For questions about using the website, official links, products, representation or commercial contact, speak with American Magic Hair through the official channel.",
    whatsappLabel: "Talk to AMH",
    secondaryLabel: "View Privacy Policy",
    secondaryHref: "/en/privacidade",
  },
  ar: {
    eyebrow: "American Magic Hair",
    title: "شروط الاستخدام",
    description:
      "توجه هذه الشروط استخدام الموقع المؤسسي لـ American Magic Hair، بما في ذلك صفحات المحتوى والروابط التجارية والنماذج والتوجيهات إلى المتجر الإلكتروني وقنوات الاتصال الرسمية.",
    lastUpdate: "آخر تحديث: 2026",
    sections: [
      {
        title: "1. قبول الشروط",
        paragraphs: [
          "عند الوصول إلى هذا الموقع، يقر المستخدم بمعرفته بهذه الشروط ويوافق على استخدام الصفحات والمحتويات والروابط الرسمية بطريقة مناسبة وقانونية ومسؤولة.",
        ],
      },
      {
        title: "2. المحتوى المؤسسي",
        paragraphs: [
          "المعلومات المتاحة على الموقع ذات غرض مؤسسي وتجاري وإعلامي. قد تقوم American Magic Hair بتحديث النصوص والصور والروابط والمنتجات والحملات والصفحات في أي وقت دون إشعار مسبق.",
          "يمكن استكمال أوصاف المنتجات والخطوط والفرص التجارية والتوسع عبر القنوات الرسمية أو المتجر الإلكتروني أو الدعم أو الممثلين المعتمدين.",
        ],
      },
      {
        title: "3. المتجر الإلكتروني والخدمات الخارجية",
        paragraphs: [
          "قد يوجه الموقع المستخدم إلى المتجر الإلكتروني أو واتساب أو الشبكات الاجتماعية أو الفيديوهات أو منصات طرف ثالث. لهذه البيئات قواعدها وشروطها وسياسات الخصوصية وطرق الدفع الخاصة بها.",
          "تنصح American Magic Hair المستخدم بقراءة شروط كل بيئة خارجية قبل إجراء عمليات شراء أو إرسال معلومات أو التعاقد على خدمات.",
        ],
      },
      {
        title: "4. الاستخدام المسموح",
        paragraphs: [
          "يجب على المستخدم استخدام الموقع بطريقة أخلاقية، دون محاولة المساس بالأمان أو نسخ المحتوى بشكل غير مناسب أو إدخال بيانات كاذبة أو الإضرار بالغير أو استخدام العلامة دون تصريح.",
        ],
      },
      {
        title: "5. الملكية الفكرية",
        paragraphs: [
          "العلامات والأسماء والنصوص والصور والفيديوهات والهوية البصرية والعناصر الرسومية والمواد والمحتويات الأخرى المتعلقة بـ American Magic Hair تعود للعلامة أو لأصحابها المعنيين ولا يجوز استخدامها دون تصريح.",
        ],
      },
      {
        title: "6. حدود المسؤولية",
        paragraphs: [
          "تسعى American Magic Hair إلى الحفاظ على معلومات صحيحة ومحدثة، لكنها لا تضمن الغياب الكامل للأخطاء أو الانقطاعات أو التغييرات في الروابط الخارجية أو منصات الطرف الثالث أو الخدمات الخارجة عن سيطرة العلامة المباشرة.",
        ],
      },
      {
        title: "7. تغييرات الشروط",
        paragraphs: [
          "قد يتم تحديث شروط الاستخدام هذه لتعكس تغييرات في الموقع أو القنوات أو الخدمات أو التشريعات أو الاستراتيجية المؤسسية. ستظل النسخة الحالية متاحة دائماً في هذه الصفحة.",
        ],
      },
    ],
    contactTitle: "أسئلة حول الشروط",
    contactText:
      "للاستفسارات حول استخدام الموقع أو الروابط الرسمية أو المنتجات أو التمثيل أو الاتصال التجاري، تواصل مع American Magic Hair عبر القناة الرسمية.",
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

export default async function TermsPage({ params }: LocalizedLegalPageProps) {
  const { locale } = await params;
  const currentLocale = getLocale(locale);
  const copy = legalCopies[currentLocale];

  return <LegalPageContent copy={copy} locale={currentLocale} />;
}
