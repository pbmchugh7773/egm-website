import { getDictionary } from "@/lib/getDictionary";
import type { Locale } from "@/lib/i18n";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  const t = dict.aboutPage;

  return (
    <>
      {/* Header */}
      <section className="bg-primary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.title}</h1>
          <p className="text-white/80 text-lg max-w-2xl">{t.subtitle}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {t.introP1 && <p className="text-lg text-medium-gray leading-relaxed">{t.introP1}</p>}
          {t.introP2 && <p className="text-medium-gray leading-relaxed">{t.introP2}</p>}
          {t.introP3 && <p className="text-medium-gray leading-relaxed">{t.introP3}</p>}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-light-gray py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-dark-gray mb-4">{t.missionTitle}</h2>
            <p className="text-medium-gray leading-relaxed">{t.missionP1}</p>
          </div>
          {t.visionTitle && (
            <div>
              <h2 className="text-2xl font-bold text-dark-gray mb-4">{t.visionTitle}</h2>
              <p className="text-medium-gray leading-relaxed">{t.visionP1}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
