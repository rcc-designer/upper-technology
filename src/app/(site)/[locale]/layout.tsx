import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, locales } from "@/lib/routes";
import { content } from "@/content";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "@/styles/globals.css";
import { SectionMotion } from "@/components/section-motion";
export const metadata: Metadata = {
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
};
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale === "pt" ? "pt-BR" : locale === "en" ? "en-US" : "es"}>
      <body>
        <Header locale={locale} nav={content[locale].nav} />
        {children}
        <Footer locale={locale} />
        <SectionMotion />
      </body>
    </html>
  );
}
