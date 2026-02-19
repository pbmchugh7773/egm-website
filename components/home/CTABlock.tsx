import Button from "../ui/Button";

interface CTABlockDict {
  title: string;
  subtitle: string;
  cta1: string;
  cta2: string;
}

export default function CTABlock({ dict, locale }: { dict: CTABlockDict; locale: string }) {
  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{dict.title}</h2>
        <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">{dict.subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={`/${locale}/contact`} variant="white">{dict.cta1}</Button>
          <Button href={`/${locale}/methodology`} variant="secondary" className="border-white text-white hover:bg-white hover:text-primary">
            {dict.cta2}
          </Button>
        </div>
      </div>
    </section>
  );
}
