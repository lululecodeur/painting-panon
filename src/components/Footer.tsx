import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

function RavenIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Raven logo">
      <ellipse cx="18" cy="22" rx="8" ry="7" fill="#F2EBD9" />
      <circle cx="24" cy="13" r="5" fill="#F2EBD9" />
      <polygon points="29,12 33,14 29,15" fill="#F2EBD9" />
      <circle cx="26" cy="12" r="1" fill="#0b0914" />
      <path d="M10 20 Q4 14 8 10 Q14 18 18 22 Z" fill="#F2EBD9" />
      <path d="M14 28 Q12 34 10 36 Q15 30 18 29 Q21 30 26 36 Q24 34 22 28 Z" fill="#F2EBD9" />
      <line x1="16" y1="29" x2="14" y2="34" stroke="#F2EBD9" strokeWidth="1.2" />
      <line x1="20" y1="29" x2="22" y2="34" stroke="#F2EBD9" strokeWidth="1.2" />
    </svg>
  );
}

const linkClass =
  'relative w-fit font-[Montserrat] text-sm text-[#F2EBD9]/60 transition-colors duration-200 hover:text-[#F2EBD9] ' +
  'after:absolute after:left-0 after:-bottom-px after:h-px after:w-0 after:bg-[#F2EBD9]/50 ' +
  'after:transition-all after:duration-300 hover:after:w-full';

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang].footer;

  return (
    <footer className="bg-[#0b0914] font-[Montserrat]">
      <div className="max-w-6xl mx-auto px-8 border-t border-[#F2EBD9]/20">

        {/* Three-column row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16 items-start">

          {/* Left — navigation links (order-2 on mobile, order-1 on desktop) */}
          <div className="flex flex-col gap-2 order-2 md:order-1">
            <span className="text-[#F2EBD9]/30 text-[0.65rem] uppercase tracking-[0.2em] mb-3">
              {t.navigateLabel}
            </span>
            {t.links.map(({ label, to }) => (
              <Link key={to} to={to} className={linkClass}>
                {label}
              </Link>
            ))}
          </div>

          {/* Center — raven logo (order-1 on mobile, order-2 on desktop) */}
          <div className="flex flex-col items-center gap-4 order-1 md:order-2">
            <RavenIcon />
            <span className="font-[Cinzel] text-[#F2EBD9]/70 text-base tracking-widest">
              Manon Godek
            </span>
          </div>

          {/* Right — contact (order-3 on both) */}
          <div className="flex flex-col gap-2 order-3 md:items-end">
            <span className="text-[#F2EBD9]/30 text-[0.65rem] uppercase tracking-[0.2em] mb-3">
              {t.contactLabel}
            </span>
            <a href="mailto:contact@manongodekart.com" className={linkClass}>
              contact@manongodekart.com
            </a>
          </div>

        </div>

        {/* Copyright bar */}
        <div className="border-t border-[#F2EBD9]/10 py-6 text-center">
          <p className="text-[#F2EBD9]/25 text-[0.7rem] tracking-widest uppercase">
            {t.copyright}
          </p>
        </div>

      </div>
    </footer>
  );
}
