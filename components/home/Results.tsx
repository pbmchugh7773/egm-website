interface ResultsDict {
  title: string;
  subtitle: string;
  items: string[];
  stats: { value: string; label: string }[];
}

export default function Results({ dict }: { dict: ResultsDict }) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-gray mb-4">{dict.title}</h2>
            <p className="text-medium-gray text-lg mb-8">{dict.subtitle}</p>
            <ul className="space-y-4">
              {dict.items.map((result) => (
                <li key={result} className="flex items-start gap-3">
                  <svg className="text-primary mt-1 shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span className="text-dark-gray">{result}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {dict.stats.map((stat) => (
              <div key={stat.label} className="bg-light-gray rounded-xl p-6 text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm text-medium-gray">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
