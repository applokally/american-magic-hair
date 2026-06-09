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
    title: "Política de Privacidade",
    description:
      "Esta política explica como a American Magic Hair trata informações coletadas em seus canais digitais, incluindo site institucional, formulários, links de contato, páginas de produtos e comunicações oficiais.",
    lastUpdate: "Última atualização: 2026",
    sections: [
      {
        title: "1. Informações que podemos coletar",
        paragraphs: [
          "Podemos coletar informações fornecidas voluntariamente pelo usuário, como nome, e-mail, telefone, cidade, país, interesse comercial, mensagens enviadas em formulários e dados compartilhados em contatos via WhatsApp ou canais oficiais.",
          "Também podemos coletar dados técnicos de navegação, como endereço IP, tipo de dispositivo, navegador, idioma, páginas acessadas, tempo de navegação e interações com botões, banners e links.",
        ],
      },
      {
        title: "2. Como usamos as informações",
        paragraphs: [
          "Utilizamos os dados para responder solicitações, enviar informações sobre produtos, oportunidades comerciais, representação, expansão internacional, atendimento, campanhas institucionais e melhoria da experiência no site.",
          "As informações também podem ser utilizadas para segurança, prevenção de uso indevido, análise de performance e cumprimento de obrigações legais ou regulatórias aplicáveis.",
        ],
      },
      {
        title: "3. Compartilhamento de dados",
        paragraphs: [
          "A American Magic Hair não vende dados pessoais. O compartilhamento pode ocorrer apenas quando necessário para atendimento, operação do site, ferramentas de comunicação, hospedagem, análise, cumprimento legal ou proteção dos direitos da marca.",
          "Quando o usuário acessa links externos, como loja online, WhatsApp, redes sociais ou plataformas de terceiros, o tratamento de dados passa a seguir também as políticas desses respectivos serviços.",
        ],
      },
      {
        title: "4. Cookies e tecnologias semelhantes",
        paragraphs: [
          "O site pode utilizar cookies para melhorar a navegação, entender preferências, medir desempenho, manter segurança e otimizar conteúdos. O usuário pode ajustar as permissões de cookies nas configurações do navegador.",
        ],
      },
      {
        title: "5. Segurança e retenção",
        paragraphs: [
          "Adotamos medidas razoáveis para proteger informações contra acesso não autorizado, alteração, divulgação ou destruição indevida. Os dados são mantidos pelo período necessário para cumprir as finalidades descritas nesta política ou obrigações legais.",
        ],
      },
      {
        title: "6. Direitos do titular",
        paragraphs: [
          "O usuário pode solicitar confirmação de tratamento, acesso, correção, atualização, exclusão, revogação de consentimento ou informações sobre o uso dos seus dados, conforme a legislação aplicável.",
        ],
      },
      {
        title: "7. Alterações nesta política",
        paragraphs: [
          "Esta Política de Privacidade pode ser atualizada para refletir mudanças no site, em ferramentas utilizadas, em canais de atendimento ou em exigências legais. A versão vigente estará sempre disponível nesta página.",
        ],
      },
    ],
    contactTitle: "Contato sobre privacidade",
    contactText:
      "Para dúvidas, solicitações ou informações sobre esta Política de Privacidade, fale com a equipe American Magic Hair pelo canal oficial de atendimento.",
    whatsappLabel: "Falar com a AMH",
    secondaryLabel: "Ver Política de Cookies",
    secondaryHref: "/pt-BR/cookies",
  },
  en: {
    eyebrow: "American Magic Hair",
    title: "Privacy Policy",
    description:
      "This policy explains how American Magic Hair handles information collected through its digital channels, including the institutional website, forms, contact links, product pages and official communications.",
    lastUpdate: "Last updated: 2026",
    sections: [
      {
        title: "1. Information we may collect",
        paragraphs: [
          "We may collect information voluntarily provided by users, such as name, e-mail, phone number, city, country, commercial interest, messages submitted through forms and data shared through WhatsApp or official channels.",
          "We may also collect technical browsing data, such as IP address, device type, browser, language, pages accessed, browsing time and interactions with buttons, banners and links.",
        ],
      },
      {
        title: "2. How we use information",
        paragraphs: [
          "We use data to respond to requests, send information about products, commercial opportunities, representation, international expansion, support, institutional campaigns and improvements to the website experience.",
          "Information may also be used for security, prevention of misuse, performance analysis and compliance with applicable legal or regulatory obligations.",
        ],
      },
      {
        title: "3. Data sharing",
        paragraphs: [
          "American Magic Hair does not sell personal data. Sharing may occur only when necessary for support, website operation, communication tools, hosting, analytics, legal compliance or protection of the brand's rights.",
          "When users access external links, such as the online store, WhatsApp, social networks or third-party platforms, data processing will also follow the policies of those respective services.",
        ],
      },
      {
        title: "4. Cookies and similar technologies",
        paragraphs: [
          "The website may use cookies to improve browsing, understand preferences, measure performance, maintain security and optimize content. Users may adjust cookie permissions in their browser settings.",
        ],
      },
      {
        title: "5. Security and retention",
        paragraphs: [
          "We adopt reasonable measures to protect information against unauthorized access, alteration, disclosure or improper destruction. Data is kept for the period necessary to fulfill the purposes described in this policy or legal obligations.",
        ],
      },
      {
        title: "6. User rights",
        paragraphs: [
          "Users may request confirmation of processing, access, correction, update, deletion, withdrawal of consent or information about the use of their data, according to applicable legislation.",
        ],
      },
      {
        title: "7. Changes to this policy",
        paragraphs: [
          "This Privacy Policy may be updated to reflect changes to the website, tools used, support channels or legal requirements. The current version will always be available on this page.",
        ],
      },
    ],
    contactTitle: "Privacy contact",
    contactText:
      "For questions, requests or information about this Privacy Policy, contact the American Magic Hair team through the official support channel.",
    whatsappLabel: "Talk to AMH",
    secondaryLabel: "View Cookie Policy",
    secondaryHref: "/en/cookies",
  },
  ar: {
    eyebrow: "American Magic Hair",
    title: "سياسة الخصوصية",
    description:
      "توضح هذه السياسة كيفية تعامل American Magic Hair مع المعلومات التي يتم جمعها من قنواتها الرقمية، بما في ذلك الموقع المؤسسي والنماذج وروابط الاتصال وصفحات المنتجات والاتصالات الرسمية.",
    lastUpdate: "آخر تحديث: 2026",
    sections: [
      {
        title: "1. المعلومات التي قد نجمعها",
        paragraphs: [
          "قد نجمع معلومات يقدمها المستخدم طوعاً، مثل الاسم والبريد الإلكتروني ورقم الهاتف والمدينة والدولة والاهتمام التجاري والرسائل المرسلة عبر النماذج والبيانات المشتركة عبر واتساب أو القنوات الرسمية.",
          "قد نجمع أيضاً بيانات تقنية للتصفح، مثل عنوان IP ونوع الجهاز والمتصفح واللغة والصفحات التي تم الوصول إليها ووقت التصفح والتفاعلات مع الأزرار واللافتات والروابط.",
        ],
      },
      {
        title: "2. كيف نستخدم المعلومات",
        paragraphs: [
          "نستخدم البيانات للرد على الطلبات وإرسال معلومات حول المنتجات والفرص التجارية والتمثيل والتوسع الدولي والدعم والحملات المؤسسية وتحسين تجربة الموقع.",
          "يمكن أيضاً استخدام المعلومات للأمان ومنع سوء الاستخدام وتحليل الأداء والامتثال للالتزامات القانونية أو التنظيمية المعمول بها.",
        ],
      },
      {
        title: "3. مشاركة البيانات",
        paragraphs: [
          "لا تبيع American Magic Hair البيانات الشخصية. قد تتم المشاركة فقط عند الضرورة للدعم أو تشغيل الموقع أو أدوات الاتصال أو الاستضافة أو التحليلات أو الامتثال القانوني أو حماية حقوق العلامة.",
          "عند الوصول إلى روابط خارجية، مثل المتجر الإلكتروني أو واتساب أو الشبكات الاجتماعية أو منصات الطرف الثالث، يخضع التعامل مع البيانات أيضاً لسياسات تلك الخدمات.",
        ],
      },
      {
        title: "4. ملفات تعريف الارتباط والتقنيات المشابهة",
        paragraphs: [
          "قد يستخدم الموقع ملفات تعريف الارتباط لتحسين التصفح وفهم التفضيلات وقياس الأداء والحفاظ على الأمان وتحسين المحتوى. يمكن للمستخدم ضبط أذونات ملفات تعريف الارتباط من إعدادات المتصفح.",
        ],
      },
      {
        title: "5. الأمان والاحتفاظ",
        paragraphs: [
          "نعتمد تدابير معقولة لحماية المعلومات من الوصول غير المصرح به أو التغيير أو الإفصاح أو الإتلاف غير المناسب. يتم الاحتفاظ بالبيانات للفترة اللازمة لتحقيق الأغراض الموضحة في هذه السياسة أو الالتزامات القانونية.",
        ],
      },
      {
        title: "6. حقوق المستخدم",
        paragraphs: [
          "يمكن للمستخدم طلب تأكيد المعالجة أو الوصول أو التصحيح أو التحديث أو الحذف أو سحب الموافقة أو معلومات حول استخدام بياناته وفقاً للتشريعات المعمول بها.",
        ],
      },
      {
        title: "7. التغييرات على هذه السياسة",
        paragraphs: [
          "قد يتم تحديث سياسة الخصوصية هذه لتعكس تغييرات في الموقع أو الأدوات المستخدمة أو قنوات الدعم أو المتطلبات القانونية. ستكون النسخة الحالية متاحة دائماً في هذه الصفحة.",
        ],
      },
    ],
    contactTitle: "التواصل بشأن الخصوصية",
    contactText:
      "للاستفسارات أو الطلبات أو المعلومات المتعلقة بسياسة الخصوصية هذه، تواصل مع فريق American Magic Hair عبر قناة الدعم الرسمية.",
    whatsappLabel: "تواصل مع AMH",
    secondaryLabel: "عرض سياسة ملفات تعريف الارتباط",
    secondaryHref: "/ar/cookies",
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

export default async function PrivacyPage({ params }: LocalizedLegalPageProps) {
  const { locale } = await params;
  const currentLocale = getLocale(locale);
  const copy = legalCopies[currentLocale];

  return <LegalPageContent copy={copy} locale={currentLocale} />;
}
