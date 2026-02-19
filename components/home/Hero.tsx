import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";

interface HeroDict {
  subtitle: string;
  titleStart: string;
  titleHighlight: string;
  titleEnd: string;
  description: string;
  cta1: string;
  cta2: string;
  imageAlt: string;
}

export default function Hero({ dict, locale }: { dict: HeroDict; locale: string }) {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Layout: text left, image right bleeding to edge */}
      <div className="relative flex flex-col lg:flex-row min-h-[480px] lg:min-h-[520px]">

        {/* Left: Text content — constrained */}
        <div className="flex items-center w-full lg:w-1/2 py-14 md:py-20 lg:py-24 px-4 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-[52px] font-bold text-dark-gray leading-tight mb-5">
              {dict.titleStart}{" "}
              {dict.titleHighlight && (
                <span className="text-primary">{dict.titleHighlight}</span>
              )}
              {dict.titleEnd && <> {dict.titleEnd}</>}
            </h1>
            <p className="text-base md:text-[17px] text-medium-gray leading-relaxed mb-8 max-w-[420px]">
              {dict.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={`/${locale}/contact`} variant="primary">
                {dict.cta1}
              </Button>
            </div>
          </div>
        </div>

        {/* Right: Image bleeding to screen edge */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <Image
            src="/images/hero-meeting.png"
            alt={dict.imageAlt}
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      </div>

      {/* Wave transition into next section */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg
          viewBox="0 0 1440 56"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,28 C360,56 1080,0 1440,28 L1440,56 L0,56 Z"
            fill="#F4F6F7"
          />
        </svg>
      </div>
    </section>
  );
}
