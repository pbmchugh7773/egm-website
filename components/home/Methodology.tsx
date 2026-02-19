interface MethodologyDict {
  title: string;
  subtitle: string;
  steps: { title: string; description: string }[];
}

const stepIcons = [
  // Diagnose — magnifying glass
  <svg key="diagnose" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>,
  // Design — layout/grid
  <svg key="design" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M9 21V9" />
  </svg>,
  // Implement — settings/gears
  <svg key="implement" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
    <path d="M19.622 10.395l-1.097-2.65L20 6l-2-2-1.735 1.483-2.707-1.113L12.935 2h-2l-.632 2.401-2.707 1.113L6 4 4 6l1.453 1.789-1.08 2.657L2 11v2l2.401.655 1.08 2.657L4 18l2 2 1.735-1.483 2.707 1.113L11 22h2l.632-2.401 2.707-1.113L18 20l2-2-1.453-1.789 1.08-2.657L22 13v-2l-2.378-.605z" />
  </svg>,
  // Sustain — trending bar chart
  <svg key="sustain" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M18 20V10M12 20V4M6 20v-6" />
  </svg>,
];

export default function Methodology({ dict }: { dict: MethodologyDict }) {
  const arrowSize = 24; // px for arrow notch depth

  return (
    <section className="bg-light-gray py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-gray mb-4">{dict.title}</h2>
          {dict.subtitle && (
            <p className="text-medium-gray text-lg max-w-2xl mx-auto">{dict.subtitle}</p>
          )}
        </div>

        {/* Chevron/Arrow step row */}
        <div className="flex flex-col lg:flex-row mb-10 gap-px lg:gap-0">
          {dict.steps.map((step, index) => {
            const isActive = index === 0;
            const isFirst = index === 0;
            const isLast = index === dict.steps.length - 1;

            // Clip path for arrow shape
            let clipPath: string;
            if (isFirst) {
              clipPath = `polygon(0 0, calc(100% - ${arrowSize}px) 0, 100% 50%, calc(100% - ${arrowSize}px) 100%, 0 100%)`;
            } else if (isLast) {
              clipPath = `polygon(${arrowSize}px 0, 100% 0, 100% 100%, 0 100%, ${arrowSize}px 50%)`;
            } else {
              clipPath = `polygon(${arrowSize}px 0, calc(100% - ${arrowSize}px) 0, 100% 50%, calc(100% - ${arrowSize}px) 100%, 0 100%, ${arrowSize}px 50%)`;
            }

            return (
              <div
                key={step.title}
                className={`
                  flex-1 flex items-center justify-center gap-3 py-5 px-8
                  ${isActive ? "bg-primary text-white" : "bg-white text-dark-gray"}
                  ${!isFirst ? "lg:-ml-5" : ""}
                `}
                style={{
                  clipPath,
                  zIndex: index + 1,
                  position: "relative",
                }}
              >
                <span className={isActive ? "text-white" : "text-primary"}>
                  {stepIcons[index]}
                </span>
                <span className="font-bold text-sm whitespace-nowrap">{step.title}</span>
              </div>
            );
          })}
        </div>

        {/* Step descriptions below arrows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {dict.steps.map((step, index) => (
            <div key={step.title} className="text-center lg:text-left">
              <h3 className="text-base font-bold text-dark-gray mb-2">{step.title}</h3>
              <p className="text-sm text-medium-gray leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
