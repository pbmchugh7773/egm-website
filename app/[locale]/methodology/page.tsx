import { getDictionary } from "@/lib/getDictionary";
import type { Locale } from "@/lib/i18n";

export default async function MethodologyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  const t = dict.methodologyPage;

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
          <div className="space-y-8">
            {t.steps.map((step: { num: string; title: string; desc: string }) => (
              <div key={step.num} className="flex gap-6 items-start">
                <div className="shrink-0 w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-white font-bold">{step.num}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-dark-gray mb-2">{step.title}</h3>
                  <p className="text-medium-gray text-lg">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
