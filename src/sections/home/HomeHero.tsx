"use client";

import Image from "next/image";
import { use } from "react";
import { SiteShell } from "@/components/SiteShell";
import { getLocale } from "@/lib/get-locale";

type LocalizedHomePageProps = {
  params: Promise<{ locale: string }>;
};

export default function LocalizedHomePage({
  params,
}: LocalizedHomePageProps) {
  const { locale } = use(params);
  const currentLocale = getLocale(locale);

  return (
    <SiteShell locale={currentLocale}>
      <main className="bg-white" data-locale={currentLocale}>
        <section className="relative w-full">
          <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
            <Image
              src="/hero_banner.png"
              alt="American Magic Hair"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
        </section>
      </main>
    </SiteShell>
  );
}