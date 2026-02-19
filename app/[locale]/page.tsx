import { getDictionary } from "@/lib/getDictionary";
import type { Locale } from "@/lib/i18n";
import Hero from "@/components/home/Hero";
import Problems from "@/components/home/Problems";
import Services from "@/components/home/Services";
import Methodology from "@/components/home/Methodology";
import WhyEGM from "@/components/home/WhyEGM";
import CTABlock from "@/components/home/CTABlock";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <Hero dict={dict.hero} locale={locale} />
      <Problems dict={dict.problems} locale={locale} />
      <Services dict={dict.services} locale={locale} />
      <Methodology dict={dict.methodology} />
      <WhyEGM dict={dict.whyEgm} />
      <CTABlock dict={dict.ctaBlock} locale={locale} />
    </>
  );
}
