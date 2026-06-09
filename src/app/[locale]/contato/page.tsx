"use client";

import { FormEvent, use, useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { getLocale } from "@/lib/get-locale";

type LocalizedContactPageProps = {
  params: Promise<{ locale: string }>;
};

type ContactCopy = {
  title: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  messagePlaceholder: string;
  privacy: string;
  button: string;
  whatsappMessage: string;
  contactSectionLabel: string;
  contactSectionTitle: string;
  contactSectionText: string;
  socialTitle: string;
  customerServiceTitle: string;
  customerServicePhoneLabel: string;
  serviceHoursTitle: string;
  serviceHoursText: string;
  emailTitle: string;
  emailIntro: string;
  companyTitle: string;
  addressTitle: string;
  mapTitle: string;
  labels: {
    name: string;
    email: string;
    phone: string;
    message: string;
  };
};

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/magic_professional/",
    icon: "/footer-midia-2.svg",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@americanmagichair",
    icon: "/footer-midia-1.svg",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/americanmagichair/",
    icon: "/footer-midia-4.svg",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@americanmagichair6979",
    icon: "/footer-midia-3.svg",
  },
];

const contactData = {
  mainEmail: "contato@americanmagichair.com.br",
  whatsapp: "+55 (35) 99930-7836",
  customerServicePhone: "(35) 99930-7836",
  financialEmail: "financeiroamericanmagic@gmail.com",
  companyName: "Group American Magic AMH",
  cnpj: "19.656.497/0001-29",
  storeName: "Loja American Magic",
  addressLine1: "Praça Governador Benedito Valadares",
  addressLine2: "Carmo da Cachoeira - MG",
  zipCode: "CEP: 37225-000",
};

const mapQuery = encodeURIComponent(
  "Loja American Magic, Praça Governador Benedito Valadares, Carmo da Cachoeira - MG, 37225-000"
);

const contactCopies: Record<"pt-BR" | "en" | "ar", ContactCopy> = {
  "pt-BR": {
    title: "Contato",
    namePlaceholder: "Nome completo",
    emailPlaceholder: "E-mail",
    phonePlaceholder: "Telefone",
    messagePlaceholder: "Mensagem",
    privacy: "Concordo com a Política de Privacidade",
    button: "Enviar",
    whatsappMessage:
      "Olá, vim do site da AMH e gostaria de atendimento.",
    contactSectionLabel: "Atendimento AMH",
    contactSectionTitle: "Fale com a American Magic Hair",
    contactSectionText:
      "Escolha o melhor canal para falar com nossa equipe, tirar dúvidas sobre produtos, representação comercial, revenda, pedidos e atendimento.",
    socialTitle: "Redes sociais",
    customerServiceTitle: "Central de Atendimento ao Cliente",
    customerServicePhoneLabel: "Telefone/WhatsApp",
    serviceHoursTitle: "Horário de Atendimento",
    serviceHoursText: "Segunda à sexta, das 9h às 18h.",
    emailTitle: "E-mail",
    emailIntro: "Entre em contato conosco através do e-mail",
    companyTitle: "Dados da Empresa",
    addressTitle: "Nosso Endereço",
    mapTitle: "Onde estamos",
    labels: {
      name: "Nome",
      email: "E-mail",
      phone: "Telefone",
      message: "Mensagem",
    },
  },
  en: {
    title: "Contact",
    namePlaceholder: "Full name",
    emailPlaceholder: "E-mail",
    phonePlaceholder: "Phone",
    messagePlaceholder: "Message",
    privacy: "I agree with the Privacy Policy",
    button: "Send",
    whatsappMessage:
      "Hello, I came from the AMH website and would like assistance.",
    contactSectionLabel: "AMH Support",
    contactSectionTitle: "Contact American Magic Hair",
    contactSectionText:
      "Choose the best channel to speak with our team about products, commercial representation, reselling, orders and support.",
    socialTitle: "Social media",
    customerServiceTitle: "Customer Service Center",
    customerServicePhoneLabel: "Phone/WhatsApp",
    serviceHoursTitle: "Service Hours",
    serviceHoursText: "Monday to Friday, from 9 AM to 6 PM.",
    emailTitle: "E-mail",
    emailIntro: "Contact us through the e-mail",
    companyTitle: "Company Information",
    addressTitle: "Our Address",
    mapTitle: "Where we are",
    labels: {
      name: "Name",
      email: "E-mail",
      phone: "Phone",
      message: "Message",
    },
  },
  ar: {
    title: "اتصل بنا",
    namePlaceholder: "الاسم الكامل",
    emailPlaceholder: "البريد الإلكتروني",
    phonePlaceholder: "الهاتف",
    messagePlaceholder: "الرسالة",
    privacy: "أوافق على سياسة الخصوصية",
    button: "إرسال",
    whatsappMessage:
      "مرحباً، جئت من موقع AMH وأرغب في الحصول على المساعدة.",
    contactSectionLabel: "خدمة AMH",
    contactSectionTitle: "تواصل مع American Magic Hair",
    contactSectionText:
      "اختر أفضل قناة للتحدث مع فريقنا حول المنتجات والتمثيل التجاري وإعادة البيع والطلبات وخدمة العملاء.",
    socialTitle: "وسائل التواصل",
    customerServiceTitle: "مركز خدمة العملاء",
    customerServicePhoneLabel: "الهاتف/واتساب",
    serviceHoursTitle: "ساعات العمل",
    serviceHoursText: "من الاثنين إلى الجمعة، من 9 صباحاً إلى 6 مساءً.",
    emailTitle: "البريد الإلكتروني",
    emailIntro: "تواصل معنا عبر البريد الإلكتروني",
    companyTitle: "بيانات الشركة",
    addressTitle: "عنواننا",
    mapTitle: "موقعنا",
    labels: {
      name: "الاسم",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      message: "الرسالة",
    },
  },
};

function getContactCopy(locale: string): ContactCopy {
  if (locale.startsWith("ar")) {
    return contactCopies.ar;
  }

  if (locale.startsWith("en")) {
    return contactCopies.en;
  }

  return contactCopies["pt-BR"];
}

export default function LocalizedContactPage({
  params,
}: LocalizedContactPageProps) {
  const { locale } = use(params);
  const currentLocale = getLocale(locale);
  const copy = getContactCopy(currentLocale);
  const isArabic = currentLocale.startsWith("ar");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [messageText, setMessageText] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = [
      copy.whatsappMessage,
      name ? `${copy.labels.name}: ${name}` : "",
      email ? `${copy.labels.email}: ${email}` : "",
      phone ? `${copy.labels.phone}: ${phone}` : "",
      messageText ? `${copy.labels.message}: ${messageText}` : "",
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
                src="/atendente.png"
                alt="Atendimento American Magic Hair"
                className="h-full w-full object-cover object-center"
                draggable={false}
              />
            </div>

            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 h-full w-[72%] overflow-visible">
              <img
                src="/mascara_hero.png"
                alt=""
                className="absolute top-0 h-full w-auto max-w-none object-contain"
                style={{ left: "calc(5% - 195px)" }}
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
                className="w-full max-w-[540px] px-10 pb-10 pt-10 sm:px-14 lg:px-0"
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
                  className="max-w-[470px] text-[40px] font-semibold leading-[1.03] tracking-[-0.045em] text-black/80 sm:text-[48px] lg:text-[58px]"
                  style={{
                    direction: isArabic ? "rtl" : "ltr",
                    textAlign: "left",
                    unicodeBidi: "plaintext",
                  }}
                >
                  {copy.title}
                </h1>

                <form
                  className="mt-16 max-w-[520px]"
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

                  <textarea
                    name="message"
                    value={messageText}
                    onChange={(event) => setMessageText(event.target.value)}
                    placeholder={copy.messagePlaceholder}
                    required
                    rows={5}
                    className="mt-2.5 min-h-[110px] w-full resize-none border border-black/70 bg-white px-3 py-3 text-[12px] font-semibold uppercase tracking-[0.03em] text-black outline-none placeholder:text-black/45 focus:border-[#d0b86a]"
                  />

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
                      className="inline-flex min-w-[150px] items-center justify-center gap-3 rounded-full border border-[#d0b86a] bg-black px-8 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#d0b86a] hover:text-black"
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
                  src="/atendente.png"
                  alt="Atendimento American Magic Hair"
                  className="h-full w-full object-cover object-center"
                  draggable={false}
                />
              </div>

              <div className="pointer-events-none absolute inset-y-0 right-0 z-20 h-full w-[72%] overflow-visible">
                <img
                  src="/mascara_hero.png"
                  alt=""
                  className="absolute top-0 h-full w-auto max-w-none object-contain"
                  style={{ left: "calc(5% - 195px)" }}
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
                <h1
                  className="text-[clamp(24px,6vw,36px)] font-semibold leading-[1.03] tracking-[-0.045em] text-black/80"
                  style={{
                    direction: isArabic ? "rtl" : "ltr",
                    textAlign: "left",
                    unicodeBidi: "plaintext",
                  }}
                >
                  {copy.title}
                </h1>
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
              <form onSubmit={handleSubmit}>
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

                <textarea
                  name="message"
                  value={messageText}
                  onChange={(event) => setMessageText(event.target.value)}
                  placeholder={copy.messagePlaceholder}
                  required
                  rows={5}
                  className="mt-3 min-h-[118px] w-full resize-none border border-black/70 bg-white px-3 py-3 text-[12px] font-semibold uppercase tracking-[0.03em] text-black outline-none placeholder:text-black/45 focus:border-[#d0b86a]"
                />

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
                    className="inline-flex min-w-[150px] items-center justify-center gap-3 rounded-full border border-[#d0b86a] bg-black px-8 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#d0b86a] hover:text-black"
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
          <div
            className="mx-auto w-full max-w-[1420px] px-6 sm:px-10 lg:px-14"
            dir={isArabic ? "rtl" : "ltr"}
            style={{
              fontFamily:
                "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
            }}
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.42em] text-[#d0b86a]">
                  {copy.contactSectionLabel}
                </span>

                <h2 className="mt-5 max-w-[860px] text-[34px] font-semibold leading-[1.04] tracking-[-0.045em] text-[#1f1f1f] sm:text-[44px] lg:text-[56px]">
                  {copy.contactSectionTitle}
                </h2>

                <p className="mt-5 max-w-[780px] text-[16px] leading-8 text-[#2a2a2a]/72 sm:text-[18px]">
                  {copy.contactSectionText}
                </p>
              </div>

              <div className="lg:pb-2">
                <h3 className="text-[13px] font-bold uppercase tracking-[0.28em] text-[#1f1f1f] lg:text-right">
                  {copy.socialTitle}
                </h3>

                <div className="mt-5 flex flex-wrap items-center gap-4 lg:justify-end">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_12px_35px_rgba(0,0,0,0.06)] transition hover:bg-[#d0b86a]"
                    >
                      <img
                        src={social.icon}
                        alt=""
                        aria-hidden="true"
                        className="h-5 w-5"
                        style={{
                          filter:
                            "brightness(0) saturate(100%) invert(71%) sepia(21%) saturate(700%) hue-rotate(7deg) brightness(89%) contrast(89%)",
                        }}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
              <div className="relative">
                <span className="absolute -top-5 left-0 text-[52px] font-black leading-none tracking-[-0.08em] text-[#d0b86a]/18">
                  01
                </span>

                <div className="relative">
                  <h3 className="text-[15px] font-bold uppercase tracking-[0.18em] text-[#1f1f1f]">
                    {copy.customerServicePhoneLabel}
                  </h3>

                  <p className="mt-4 text-[18px] leading-8 text-[#2a2a2a]/80">
                    <a
                      href="https://wa.me/5535999307836"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-[#d0b86a]"
                    >
                      {contactData.whatsapp}
                    </a>
                  </p>

                  <p className="mt-5 text-[15px] font-bold uppercase tracking-[0.16em] text-[#1f1f1f]">
                    {copy.customerServiceTitle}
                  </p>

                  <p className="mt-3 text-[18px] leading-8 text-[#2a2a2a]/80">
                    {contactData.customerServicePhone}
                  </p>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -top-5 left-0 text-[52px] font-black leading-none tracking-[-0.08em] text-[#d0b86a]/18">
                  02
                </span>

                <div className="relative">
                  <h3 className="text-[15px] font-bold uppercase tracking-[0.18em] text-[#1f1f1f]">
                    {copy.serviceHoursTitle}
                  </h3>

                  <p className="mt-4 text-[18px] leading-8 text-[#2a2a2a]/80">
                    {copy.serviceHoursText}
                  </p>

                  <p className="mt-5 text-[15px] font-bold uppercase tracking-[0.16em] text-[#1f1f1f]">
                    {copy.emailTitle}
                  </p>

                  <p className="mt-3 text-[15px] leading-7 text-[#2a2a2a]/70">
                    {copy.emailIntro}
                  </p>

                  <div className="mt-2 space-y-2 text-[16px] leading-7 text-[#2a2a2a]/82">
                    <a
                      href={`mailto:${contactData.mainEmail}`}
                      className="block break-words transition hover:text-[#d0b86a]"
                    >
                      {contactData.mainEmail}
                    </a>
                    <a
                      href={`mailto:${contactData.financialEmail}`}
                      className="block break-words transition hover:text-[#d0b86a]"
                    >
                      {contactData.financialEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -top-5 left-0 text-[52px] font-black leading-none tracking-[-0.08em] text-[#d0b86a]/18">
                  03
                </span>

                <div className="relative">
                  <h3 className="text-[15px] font-bold uppercase tracking-[0.18em] text-[#1f1f1f]">
                    {copy.companyTitle}
                  </h3>

                  <p className="mt-4 text-[18px] leading-8 text-[#2a2a2a]/80">
                    {contactData.companyName}
                    <br />
                    CNPJ: {contactData.cnpj}
                  </p>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -top-5 left-0 text-[52px] font-black leading-none tracking-[-0.08em] text-[#d0b86a]/18">
                  04
                </span>

                <div className="relative">
                  <h3 className="text-[15px] font-bold uppercase tracking-[0.18em] text-[#1f1f1f]">
                    {copy.addressTitle}
                  </h3>

                  <p className="mt-4 text-[18px] leading-8 text-[#2a2a2a]/80">
                    {contactData.storeName}
                    <br />
                    {contactData.addressLine1}
                    <br />
                    {contactData.addressLine2}
                    <br />
                    {contactData.zipCode}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <h2 className="sr-only">{copy.mapTitle}</h2>

          <iframe
            title={copy.mapTitle}
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="h-[600px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>

      </main>
    </SiteShell>
  );
}
