import {
  ArrowUp,
  Boxes,
  Globe2,
  Handshake,
  Home,
  Info,
  Mail,
  MessageCircle,
  PackageCheck,
  Scissors,
  ShoppingBag,
  Sparkles,
  Store,
  UserRoundPlus,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/Header";

type SiteShellProps = {
  children: React.ReactNode;
  locale?: "pt-BR" | "en" | "ar";
};

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
  icon: LucideIcon;
};

type FooterColumn = {
  title: string;
  links: FooterLink[];
};

type FooterCopy = {
  brandDescription: string;
  columns: FooterColumn[];
  bottomLinks: {
    label: string;
    href: string;
  }[];
  rights: string;
};

type SocialLink = {
  icon: string;
  label: string;
  href: string;
};

const socialLinks: SocialLink[] = [
  {
    icon: "/footer-midia-1.svg",
    label: "TikTok American Magic Hair",
    href: "https://www.tiktok.com/@americanmagichair",
  },
  {
    icon: "/footer-midia-2.svg",
    label: "Instagram Magic Professional",
    href: "https://www.instagram.com/magic_professional/",
  },
  {
    icon: "/footer-midia-3.svg",
    label: "YouTube American Magic Hair",
    href: "https://www.youtube.com/@americanmagichair6979",
  },
  {
    icon: "/footer-midia-4.svg",
    label: "Facebook American Magic Hair",
    href: "https://www.facebook.com/americanmagichair/",
  },
];

const footerCopies: Record<"pt-BR" | "en" | "ar", FooterCopy> = {
  "pt-BR": {
    brandDescription:
      "Beleza profissional brasileira, criada para salões, representantes e clientes que buscam performance, cuidado e sofisticação.",
    columns: [
      {
        title: "American Magic Hair",
        links: [
          { label: "Home", href: "/pt-BR", icon: Home },
          { label: "Sobre a AMH", href: "/pt-BR/sobre", icon: Info },
          { label: "Produtos", href: "/pt-BR/produtos", icon: ShoppingBag },
          { label: "Expansão", href: "/pt-BR/expansao", icon: Globe2 },
          { label: "Contato", href: "/pt-BR/contato", icon: Mail },
        ],
      },
      {
        title: "Produtos",
        links: [
          {
            label: "Loja online",
            href: "https://lojaamericanmagic.com",
            external: true,
            icon: Store,
          },
          {
            label: "Alisamentos",
            href: "https://www.lojaamericanmagic.com/linha-profissional/alisamento-capilar",
            external: true,
            icon: Scissors,
          },
          {
            label: "Tratamentos",
            href: "https://www.lojaamericanmagic.com/profissional/acidificantes",
            external: true,
            icon: Sparkles,
          },
          {
            label: "Finalizadores",
            href: "https://www.lojaamericanmagic.com/linha-profissional/tratamento-capilar",
            external: true,
            icon: PackageCheck,
          },
          {
            label: "Kits profissionais",
            href: "https://www.lojaamericanmagic.com/profissional/kits",
            external: true,
            icon: Boxes,
          },
        ],
      },
      {
        title: "Faça parte",
        links: [
          {
            label: "Seja AMH",
            href: "https://wa.me/553599307836?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20como%20ser%20um%20consultor%20AMH.",
            external: true,
            icon: UserRoundPlus,
          },
          {
            label: "Seja representante",
            href: "https://wa.me/553599307836?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%2C%20sobre%20como%20ser%20um%20representante%20comercial%20AMH.",
            external: true,
            icon: Handshake,
          },
          {
            label: "Expansão internacional",
            href: "/pt-BR/expansao",
            icon: Globe2,
          },
          {
            label: "Fale com a AMH",
            href: "/pt-BR/contato",
            icon: MessageCircle,
          },
        ],
      },
    ],
    bottomLinks: [
      { label: "Política de Privacidade", href: "/pt-BR/privacidade" },
      { label: "Termos de Uso", href: "/pt-BR/termos" },
      { label: "Cookies", href: "/pt-BR/cookies" },
    ],
    rights: "© American Magic Hair 2026",
  },
  en: {
    brandDescription:
      "Brazilian professional beauty created for salons, representatives and clients looking for performance, care and sophistication.",
    columns: [
      {
        title: "American Magic Hair",
        links: [
          { label: "Home", href: "/en", icon: Home },
          { label: "About AMH", href: "/en/sobre", icon: Info },
          { label: "Products", href: "/en/produtos", icon: ShoppingBag },
          { label: "Expansion", href: "/en/expansao", icon: Globe2 },
          { label: "Contact", href: "/en/contato", icon: Mail },
        ],
      },
      {
        title: "Products",
        links: [
          {
            label: "Online store",
            href: "https://lojaamericanmagic.com",
            external: true,
            icon: Store,
          },
          {
            label: "Smoothing",
            href: "https://www.lojaamericanmagic.com/linha-profissional/alisamento-capilar",
            external: true,
            icon: Scissors,
          },
          {
            label: "Treatments",
            href: "https://www.lojaamericanmagic.com/profissional/acidificantes",
            external: true,
            icon: Sparkles,
          },
          {
            label: "Finishers",
            href: "https://www.lojaamericanmagic.com/linha-profissional/tratamento-capilar",
            external: true,
            icon: PackageCheck,
          },
          {
            label: "Professional kits",
            href: "https://www.lojaamericanmagic.com/profissional/kits",
            external: true,
            icon: Boxes,
          },
        ],
      },
      {
        title: "Join AMH",
        links: [
          {
            label: "Become AMH",
            href: "https://wa.me/553599307836?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20becoming%20an%20AMH%20consultant.",
            external: true,
            icon: UserRoundPlus,
          },
          {
            label: "Become a representative",
            href: "https://wa.me/553599307836?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20becoming%20an%20AMH%20commercial%20representative.",
            external: true,
            icon: Handshake,
          },
          {
            label: "International expansion",
            href: "/en/expansao",
            icon: Globe2,
          },
          {
            label: "Talk to AMH",
            href: "/en/contato",
            icon: MessageCircle,
          },
        ],
      },
    ],
    bottomLinks: [
      { label: "Privacy Policy", href: "/en/privacidade" },
      { label: "Terms of Use", href: "/en/termos" },
      { label: "Cookies", href: "/en/cookies" },
    ],
    rights: "© American Magic Hair 2026",
  },
  ar: {
    brandDescription:
      "جمال برازيلي احترافي صُمم للصالونات والممثلين والعملاء الباحثين عن الأداء والعناية والتميز.",
    columns: [
      {
        title: "American Magic Hair",
        links: [
          { label: "الرئيسية", href: "/ar", icon: Home },
          { label: "من نحن", href: "/ar/sobre", icon: Info },
          { label: "المنتجات", href: "/ar/produtos", icon: ShoppingBag },
          { label: "التوسع", href: "/ar/expansao", icon: Globe2 },
          { label: "اتصل بنا", href: "/ar/contato", icon: Mail },
        ],
      },
      {
        title: "المنتجات",
        links: [
          {
            label: "المتجر الإلكتروني",
            href: "https://lojaamericanmagic.com",
            external: true,
            icon: Store,
          },
          {
            label: "الفرد",
            href: "https://www.lojaamericanmagic.com/linha-profissional/alisamento-capilar",
            external: true,
            icon: Scissors,
          },
          {
            label: "العلاجات",
            href: "https://www.lojaamericanmagic.com/profissional/acidificantes",
            external: true,
            icon: Sparkles,
          },
          {
            label: "اللمسات النهائية",
            href: "https://www.lojaamericanmagic.com/linha-profissional/tratamento-capilar",
            external: true,
            icon: PackageCheck,
          },
          {
            label: "المجموعات الاحترافية",
            href: "https://www.lojaamericanmagic.com/profissional/kits",
            external: true,
            icon: Boxes,
          },
        ],
      },
      {
        title: "انضم إلى AMH",
        links: [
          {
            label: "كن مستشاراً",
            href: "https://wa.me/553599307836?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D9%85%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%8A%D8%AF%20%D8%B9%D9%86%20AMH.",
            external: true,
            icon: UserRoundPlus,
          },
          {
            label: "كن ممثلاً تجارياً",
            href: "https://wa.me/553599307836?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D9%85%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%8A%D8%AF%20%D8%B9%D9%86%20%D8%A7%D9%84%D8%AA%D9%85%D8%AB%D9%8A%D9%84%20%D8%A7%D9%84%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A%20AMH.",
            external: true,
            icon: Handshake,
          },
          {
            label: "التوسع الدولي",
            href: "/ar/expansao",
            icon: Globe2,
          },
          {
            label: "تواصل مع AMH",
            href: "/ar/contato",
            icon: MessageCircle,
          },
        ],
      },
    ],
    bottomLinks: [
      { label: "سياسة الخصوصية", href: "/ar/privacidade" },
      { label: "شروط الاستخدام", href: "/ar/termos" },
      { label: "ملفات تعريف الارتباط", href: "/ar/cookies" },
    ],
    rights: "© American Magic Hair 2026",
  },
};

function SiteFooter({ locale }: { locale: "pt-BR" | "en" | "ar" }) {
  const copy = footerCopies[locale];
  const isArabic = locale === "ar";

  return (
    <footer
      className="bg-[#1f1f1f]"
      dir={isArabic ? "rtl" : "ltr"}
      style={{
        fontFamily: "'Google Sans', 'Roboto', Arial, Helvetica, sans-serif",
      }}
    >
      <div className="px-6 py-8 sm:px-10 lg:px-16 lg:py-10">
        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-4 md:gap-10">
          <div
            className={`max-w-[310px] ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            <img
              src="/logo_branca.png"
              alt="American Magic Hair"
              className="h-auto w-[145px] max-w-full sm:w-[165px]"
              draggable={false}
            />

            <p className="mt-5 text-[13px] font-normal leading-6 tracking-normal text-white/62">
              {copy.brandDescription}
            </p>

            <div className="mt-5 flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group block h-[24px] w-[24px]"
                >
                  <span
                    className="block h-full w-full bg-[#d0b86a] transition group-hover:bg-white"
                    style={{
                      WebkitMask: `url(${social.icon}) center / contain no-repeat`,
                      mask: `url(${social.icon}) center / contain no-repeat`,
                    }}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {copy.columns.map((column, index) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className={`w-max max-w-full ${
                index === 0
                  ? "md:justify-self-center"
                  : index === 1
                    ? "md:justify-self-center"
                    : "md:justify-self-end"
              }`}
            >
              <h2 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-white">
                {column.title}
              </h2>

              <ul className="mt-5 space-y-3">
                {column.links.map((link) => {
                  const Icon = link.icon;

                  return (
                    <li key={`${column.title}-${link.label}`}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-3 whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.06em] text-white/80 transition hover:text-[#d0b86a]"
                      >
                        <Icon
                          size={17}
                          strokeWidth={1.8}
                          className="shrink-0 text-[#d0b86a] transition group-hover:text-white"
                          aria-hidden="true"
                        />
                        <span>{link.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mx-auto mt-8 flex max-w-[1320px] flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-white/70">
          <span>{copy.rights}</span>

          {copy.bottomLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-[#d0b86a]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function BackToTopButton() {
  return (
    <a
      href="#topo"
      aria-label="Voltar ao topo"
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#d0b86a] bg-[#1f1f1f] text-[#d0b86a] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:bg-[#d0b86a] hover:text-black"
    >
      <ArrowUp size={22} strokeWidth={2.2} aria-hidden="true" />
    </a>
  );
}

export function SiteShell({ children, locale = "pt-BR" }: SiteShellProps) {
  return (
    <>
      <div id="topo" />
      <Header locale={locale} />
      <div>{children}</div>
      <SiteFooter locale={locale} />
      <BackToTopButton />
    </>
  );
}