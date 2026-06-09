"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";

type Locale = "pt-BR" | "en" | "ar";

type HeaderProps = {
  locale?: Locale;
};

type NavigationItem = {
  label: string;
  href: string;
  external?: boolean;
};

const navigationByLocale: Record<Locale, NavigationItem[]> = {
  "pt-BR": [
    { label: "Home", href: "/pt-BR" },
    { label: "Sobre", href: "/pt-BR/sobre" },
    {
      label: "Produtos",
      href: "https://lojaamericanmagic.com",
      external: true,
    },
    { label: "Expansão", href: "/pt-BR/expansao" },
    { label: "Seja AMH", href: "/pt-BR/seja-amh" },
    { label: "Contato", href: "/pt-BR/contato" },
  ],
  en: [
    { label: "Home", href: "/en" },
    { label: "About", href: "/en/sobre" },
    {
      label: "Products",
      href: "https://lojaamericanmagic.com",
      external: true,
    },
    { label: "Expansion", href: "/en/expansao" },
    { label: "Join AMH", href: "/en/seja-amh" },
    { label: "Contact", href: "/en/contato" },
  ],
  ar: [
    { label: "الرئيسية", href: "/ar" },
    { label: "من نحن", href: "/ar/sobre" },
    {
      label: "المنتجات",
      href: "https://lojaamericanmagic.com",
      external: true,
    },
    { label: "التوسع", href: "/ar/expansao" },
    { label: "كن AMH", href: "/ar/seja-amh" },
    { label: "اتصل بنا", href: "/ar/contato" },
  ],
};

const ctaByLocale: Record<Locale, string> = {
  "pt-BR": "Fale com a AMH",
  en: "Contact AMH",
  ar: "تواصل مع AMH",
};

const localeFlags: Array<{
  locale: Locale;
  label: string;
  src: string;
}> = [
  { locale: "pt-BR", label: "Português", src: "/Flag_of_Brazil.svg" },
  { locale: "en", label: "English", src: "/united_kingdom.png" },
  { locale: "ar", label: "العربية", src: "/saudi.png" },
];

const whatsappHref =
  "https://wa.me/5535999307836?text=" +
  encodeURIComponent(
    "Olá, tudo bem? Estava no site da AMH e gostaria de saber mais informações."
  );

function getLocalizedHref(pathname: string, targetLocale: Locale) {
  const currentPath = pathname || "/";
  const segments = currentPath.split("/").filter(Boolean);
  const knownLocales = ["pt-BR", "en", "ar"];

  if (segments.length === 0) {
    return `/${targetLocale}`;
  }

  if (knownLocales.includes(segments[0])) {
    segments[0] = targetLocale;
    return `/${segments.join("/")}`;
  }

  return `/${targetLocale}${currentPath.startsWith("/") ? currentPath : `/${currentPath}`}`;
}

function isActivePath(pathname: string, href: string) {
  if (href.startsWith("http")) {
    return false;
  }

  if (href === "/pt-BR" || href === "/en" || href === "/ar") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ locale = "pt-BR" }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = navigationByLocale[locale];
  const ctaLabel = ctaByLocale[locale];

  const localizedFlags = useMemo(
    () =>
      localeFlags.map((item) => ({
        ...item,
        href: getLocalizedHref(pathname, item.locale),
      })),
    [pathname]
  );

  return (
    <header className="z-50 border-b border-black/5 bg-white/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="hidden xl:grid xl:min-h-[92px] xl:grid-cols-[auto_1fr_auto] xl:items-end xl:gap-8 xl:py-3">
          <Link
            href={`/${locale}`}
            className="flex h-full items-end"
            aria-label="American Magic Hair"
          >
            <Image
              src="/logo.png"
              alt="American Magic Hair"
              width={170}
              height={78}
              priority
              className="h-auto w-[148px] object-contain"
            />
          </Link>

          <nav className="flex h-full items-end justify-center gap-7 pb-1">
            {navigation.map((item) => {
              const active = isActivePath(pathname, item.href);
              const className = [
                "text-sm font-semibold transition-colors",
                active
                  ? "text-[#d3ba6f]"
                  : "text-[#2f3136] hover:text-[#d3ba6f]",
              ].join(" ");

              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link key={item.href} href={item.href} className={className}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex h-full items-end gap-3 pb-1">
            <div className="flex items-center gap-2">
              {localizedFlags.map((item) => {
                const selected = item.locale === locale;

                return (
                  <Link
                    key={item.locale}
                    href={item.href}
                    aria-label={item.label}
                    className={[
                      "inline-flex h-9 w-9 items-center justify-center rounded-full border transition",
                      selected
                        ? "border-[#d3ba6f] bg-[#d3ba6f]/10"
                        : "border-black/10 hover:border-[#d3ba6f]",
                    ].join(" ")}
                  >
                    <Image
                      src={item.src}
                      alt={item.label}
                      width={20}
                      height={20}
                      className="h-5 w-5 rounded-full object-cover"
                    />
                  </Link>
                );
              })}
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#d3ba6f] px-4 text-sm font-medium text-[#111111] transition-colors duration-300 hover:bg-[#d3ba6f]"
            >
              <Image
                src="/whatsapp.svg"
                alt="WhatsApp"
                width={15}
                height={15}
                className="h-[15px] w-[15px] transition duration-300 group-hover:brightness-0"
              />
              <span>{ctaLabel}</span>
            </a>
          </div>
        </div>

        <div className="flex min-h-[82px] items-center justify-between gap-3 py-3 xl:hidden">
          <Link
            href={`/${locale}`}
            className="shrink-0"
            aria-label="American Magic Hair"
          >
            <Image
              src="/logo.png"
              alt="American Magic Hair"
              width={150}
              height={68}
              priority
              className="h-auto w-[108px] object-contain sm:w-[124px]"
            />
          </Link>

          <div className="flex shrink-0 items-center gap-3">
            <div className="flex items-center gap-2">
              {localizedFlags.map((item) => {
                const selected = item.locale === locale;

                return (
                  <Link
                    key={item.locale}
                    href={item.href}
                    aria-label={item.label}
                    className={[
                      "inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border transition",
                      selected
                        ? "border-[#d3ba6f] bg-[#d3ba6f]/10"
                        : "border-black/10 hover:border-[#d3ba6f]",
                    ].join(" ")}
                  >
                    <Image
                      src={item.src}
                      alt={item.label}
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] rounded-full object-cover"
                    />
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Abrir menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d3ba6f] text-[#111111] transition hover:bg-[#d3ba6f]/10"
            >
              <span className="relative block h-4 w-5">
                <span
                  className={[
                    "absolute left-0 top-0 h-[2px] w-5 bg-current transition duration-300",
                    isMenuOpen ? "translate-y-[7px] rotate-45" : "",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-[7px] h-[2px] w-5 bg-current transition duration-300",
                    isMenuOpen ? "opacity-0" : "",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-[14px] h-[2px] w-5 bg-current transition duration-300",
                    isMenuOpen ? "-translate-y-[7px] -rotate-45" : "",
                  ].join(" ")}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          className={[
            "overflow-hidden border-t border-black/5 xl:hidden",
            isMenuOpen
              ? "max-h-[420px] opacity-100"
              : "max-h-0 border-t-0 opacity-0",
            "transition-all duration-300 ease-out",
          ].join(" ")}
        >
          <div
            className={[
              "pb-4 pt-4 transition-all duration-300 ease-out",
              isMenuOpen ? "translate-y-0" : "-translate-y-2",
            ].join(" ")}
          >
            <nav className="flex flex-col gap-1">
              {navigation.map((item) => {
                const active = isActivePath(pathname, item.href);
                const className = [
                  "rounded-2xl px-3 py-3 text-sm font-semibold transition-colors",
                  active
                    ? "text-[#d3ba6f]"
                    : "text-[#2f3136] hover:text-[#d3ba6f]",
                ].join(" ");

                if (item.external) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className={className}
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={className}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="group mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#d3ba6f] px-4 text-sm font-medium text-[#111111] transition-colors duration-300 hover:bg-[#d3ba6f]"
            >
              <Image
                src="/whatsapp.svg"
                alt="WhatsApp"
                width={15}
                height={15}
                className="h-[15px] w-[15px] transition duration-300 group-hover:brightness-0"
              />
              <span>{ctaLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}