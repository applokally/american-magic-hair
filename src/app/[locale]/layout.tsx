import { isRtl } from "@/lib/i18n";
import { getLocale } from "@/lib/get-locale";

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  const currentLocale = getLocale(locale);

  return (
    <div
      lang={currentLocale}
      dir={isRtl(currentLocale) ? "rtl" : "ltr"}
      data-locale={currentLocale}
    >
      {children}
    </div>
  );
}