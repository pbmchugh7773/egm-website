interface ProblemsDict {
  title: string;
  subtitle: string;
  learnMore: string;
  items: { title: string; description: string }[];
}

const icons = [
  // Inefficient Workflows — gears/cog
  <svg key="gears" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
    <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
    <path d="M19.622 10.395l-1.097-2.65L20 6l-2-2-1.735 1.483-2.707-1.113L12.935 2h-2l-.632 2.401-2.707 1.113L6 4 4 6l1.453 1.789-1.08 2.657L2 11v2l2.401.655 1.08 2.657L4 18l2 2 1.735-1.483 2.707 1.113L11 22h2l.632-2.401 2.707-1.113L18 20l2-2-1.453-1.789 1.08-2.657L22 13v-2l-2.378-.605z" />
  </svg>,
  // Underutilized Capacity — monitor with settings
  <svg key="monitor" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
    <path d="M9 10h6M12 7v6" />
  </svg>,
  // Revenue Leakage — chart with upward trend
  <svg key="chart" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
    <path d="M3 3v18h18" />
    <path d="M7 14l4-6 4 4 4-7" />
    <polyline points="15 5 19 5 19 9" />
  </svg>,
];

export default function Problems({ dict, locale }: { dict: ProblemsDict; locale?: string }) {
  return (
    <section className="bg-light-gray py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-gray mb-4">{dict.title}</h2>
          <p className="text-medium-gray text-lg max-w-2xl mx-auto">{dict.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dict.items.map((item, i) => (
            <div key={item.title} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="mb-5 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                {icons[i]}
              </div>
              <h3 className="text-xl font-semibold text-dark-gray mb-3">{item.title}</h3>
              <p className="text-medium-gray leading-relaxed flex-1">{item.description}</p>
              <a
                href={`/${locale ?? "en"}/services`}
                className="mt-5 inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
              >
                {dict.learnMore}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-1">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
