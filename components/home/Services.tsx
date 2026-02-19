import Button from "../ui/Button";

interface ServicesDict {
  title: string;
  subtitle: string;
  viewAll: string;
  learnMore: string;
  items: { title: string; description: string }[];
}

const icons = [
  // Workflow Optimization — magnifying glass / search
  <svg key="search" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>,
  // Operational Performance & KPI Systems — bar chart / dashboard
  <svg key="kpi" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
    <path d="M7 13l3-4 3 3 4-6" />
  </svg>,
  // Capacity Staffing Strategy — people / team
  <svg key="people" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
  </svg>,
  // Revenue & Process Optimization — trending upward chart
  <svg key="revenue" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
    <path d="M18 20V10M12 20V4M6 20v-6" />
    <path d="M18 10l-4-4-4 4" />
  </svg>,
];

export default function Services({ dict, locale }: { dict: ServicesDict; locale: string }) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-gray mb-4">{dict.title}</h2>
          <p className="text-medium-gray text-lg max-w-2xl mx-auto">{dict.subtitle}</p>
        </div>

        {/* Cards container with wave background */}
        <div className="relative rounded-2xl overflow-hidden border border-light-gray shadow-sm">
          {/* Wave background decoration */}
          <div className="absolute inset-0 pointer-events-none">
            <svg
              viewBox="0 0 1200 400"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute bottom-0 left-0 w-full h-full opacity-40"
              preserveAspectRatio="xMidYMax meet"
            >
              <path
                d="M0,300 C200,240 400,360 600,300 C800,240 1000,360 1200,300 L1200,400 L0,400 Z"
                fill="#17A2B8"
                opacity="0.12"
              />
              <path
                d="M0,340 C150,300 350,380 600,340 C850,300 1050,380 1200,340 L1200,400 L0,400 Z"
                fill="#0E7C7B"
                opacity="0.10"
              />
              <path
                d="M0,320 C250,280 500,360 750,320 C900,295 1100,340 1200,320 L1200,400 L0,400 Z"
                fill="#17A2B8"
                opacity="0.08"
              />
            </svg>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-light-gray">
            {dict.items.map((service, i) => (
              <div
                key={service.title}
                className="bg-white p-8 flex flex-col hover:bg-primary/5 transition-colors group"
              >
                <div className="mb-4 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                  {icons[i]}
                </div>
                <h3 className="text-base font-bold text-dark-gray mb-2">{service.title}</h3>
                <p className="text-medium-gray text-sm leading-relaxed flex-1">{service.description}</p>
                <a
                  href={`/${locale}/services`}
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

        <div className="text-center mt-10">
          <Button href={`/${locale}/services`} variant="secondary">{dict.viewAll}</Button>
        </div>
      </div>
    </section>
  );
}
