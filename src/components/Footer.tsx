import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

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

          {/* Center — logo (order-1 on mobile, order-2 on desktop) */}
          {/* Drop your logo file at public/logo.jpg to display it here */}
          <div className="flex flex-col items-center gap-4 order-1 md:order-2">
            <img src="/RavenHighlightSquare-removebg-preview.png" className="h-44 w-auto object-contain opacity-70" />
          </div>

          {/* Right — contact (order-3 on both) */}
          <div className="flex flex-col gap-2 order-3 md:items-end">
            <span className="text-[#F2EBD9]/30 text-[0.65rem] uppercase tracking-[0.2em] mb-3">
              {t.contactLabel}
            </span>
            <a href="mailto:contact@manongodekart.com" className={linkClass}>
              contact@manongodekart.com
            </a>
            <a href="https://ko-fi.com/manongodek" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Support me here !
            </a>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="border-t border-[#F2EBD9]/10 py-6 text-center">
          <p className="text-[#F2EBD9]/25 text-[0.7rem] tracking-widest uppercase">{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
