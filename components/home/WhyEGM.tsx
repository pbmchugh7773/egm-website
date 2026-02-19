interface WhyEGMDict {
  title: string;
  subtitle: string;
  imagePlaceholder: string;
  items: { title: string; description: string }[];
}

export default function WhyEGM({ dict }: { dict: WhyEGMDict }) {
  return (
    <section className="bg-light-gray py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-gray mb-4">{dict.title}</h2>
            <p className="text-medium-gray text-lg mb-6">{dict.subtitle}</p>
            <div className="relative w-full aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center">
              <p className="text-sm text-medium-gray">{dict.imagePlaceholder}</p>
            </div>
          </div>
          <div className="space-y-6">
            {dict.items.map((item, index) => (
              <div key={item.title} className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-dark-gray mb-1">{item.title}</h3>
                  <p className="text-medium-gray text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
