import { getDictionary } from "@/lib/getDictionary";
import type { Locale } from "@/lib/i18n";
import Button from "@/components/ui/Button";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  const t = dict.servicesPage;

  return (
    <>
      <section className="bg-primary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.title}</h1>
          <p className="text-white/80 text-lg max-w-2xl">{t.subtitle}</p>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.items.map((s: { title: string; desc: string; detail?: string }) => (
              <div key={s.title} className="border border-light-gray rounded-xl p-8">
                <h3 className="text-xl font-semibold text-dark-gray mb-3">{s.title}</h3>
                <p className="text-medium-gray mb-4">{s.desc}</p>
                {s.detail && <p className="text-medium-gray text-sm leading-relaxed mb-4">{s.detail}</p>}
                {!s.detail && <p className="text-sm text-medium-gray italic">{t.comingSoon}</p>}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href={`/${locale}/contact`} variant="primary">{t.cta}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
