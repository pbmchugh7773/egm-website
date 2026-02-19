import { getDictionary } from "@/lib/getDictionary";
import type { Locale } from "@/lib/i18n";
import Button from "@/components/ui/Button";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  const t = dict.contactPage;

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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-dark-gray mb-6">{t.formTitle}</h2>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-dark-gray mb-1">{t.firstName}</label>
                    <input id="firstName" type="text" className="w-full border border-light-gray rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-dark-gray mb-1">{t.lastName}</label>
                    <input id="lastName" type="text" className="w-full border border-light-gray rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark-gray mb-1">{t.email}</label>
                  <input id="email" type="email" className="w-full border border-light-gray rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                </div>
                <div>
                  <label htmlFor="organization" className="block text-sm font-medium text-dark-gray mb-1">{t.organization}</label>
                  <input id="organization" type="text" className="w-full border border-light-gray rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-gray mb-1">{t.message}</label>
                  <textarea id="message" rows={5} className="w-full border border-light-gray rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none" />
                </div>
                <Button type="submit" variant="primary">{t.send}</Button>
              </form>
            </div>
            <div className="lg:pl-8">
              <h2 className="text-2xl font-bold text-dark-gray mb-6">{t.infoTitle}</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-dark-gray mb-1">{t.emailLabel}</h3>
                  <p className="text-medium-gray">info@egmconsultant.cl</p>
                </div>
                <div>
                  <h3 className="font-semibold text-dark-gray mb-1">{t.phoneLabel}</h3>
                  <p className="text-medium-gray">+56 979872048</p>
                </div>
                <div>
                  <h3 className="font-semibold text-dark-gray mb-1">{t.followLabel}</h3>
                  <a href="https://www.linkedin.com/in/egm-consultant-924782302/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark transition-colors text-sm font-medium">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
