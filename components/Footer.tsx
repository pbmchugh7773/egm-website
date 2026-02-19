import Image from "next/image";

interface FooterDict {
  description: string;
  servicesTitle: string;
  servicesLinks: string[];
  companyTitle: string;
  companyLinks: { about: string; methodology: string; insights: string; contact: string };
  contactTitle: string;
  copyright: string;
}

export default function Footer({ dict, locale }: { dict: FooterDict; locale: string }) {
  return (
    <footer className="bg-dark-gray text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4 inline-block bg-white rounded-lg px-3 py-2">
              <Image
                src="/images/logo.jpg"
                alt="EGM Consultant"
                width={140}
                height={52}
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/60 leading-relaxed">{dict.description}</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-white">{dict.servicesTitle}</h4>
            <ul className="space-y-2 text-sm text-white/60">
              {dict.servicesLinks.map((link) => (
                <li key={link}>
                  <a href={`/${locale}/services`} className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-white">{dict.companyTitle}</h4>
            <ul className="space-y-2 text-sm text-white/60">
              {Object.entries(dict.companyLinks).map(([key, label]) => (
                <li key={key}>
                  <a href={`/${locale}/${key}`} className="hover:text-white transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4 text-white">{dict.contactTitle}</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>info@egmconsultant.cl</li>
              <li>+56 979872048</li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="https://www.linkedin.com/in/egm-consultant-924782302/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} {dict.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
