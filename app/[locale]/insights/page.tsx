import { getDictionary } from "@/lib/getDictionary";
import type { Locale } from "@/lib/i18n";

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  const t = dict.insightsPage;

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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.articles.map((article: { title: string; category: string }) => (
              <div key={article.title} className="border border-light-gray rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-video bg-light-gray flex items-center justify-center">
                  <p className="text-sm text-medium-gray">{t.imagePlaceholder}</p>
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-secondary uppercase tracking-wide">{article.category}</span>
                  <h3 className="text-lg font-semibold text-dark-gray mt-2 mb-2">{article.title}</h3>
                  <p className="text-sm text-medium-gray">{t.comingSoon}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
