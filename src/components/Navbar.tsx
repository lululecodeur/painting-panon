import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

function RavenIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Raven logo"
    >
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

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L2.25 2.25h6.844l4.262 5.633L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

const languages = [
  { value: 'en', label: 'EN' },
  { value: 'fr', label: 'FR' },
] as const;

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const t = translations[lang].nav;
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close mobile menu and lang dropdown on route change
  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  const navLinks = [
    { label: t.home, to: '/' },
    { label: t.about, to: '/about' },
    { label: t.portfolio, to: '/portfolio' },
    { label: t.contact, to: '/contact' },
    { label: t.shop, to: '/shop' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0b0914] border-b border-[#F2EBD9]/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-200"
          >
            <RavenIcon />
            <span className="font-[Cinzel] text-[#F2EBD9] text-lg leading-none tracking-wide hidden sm:block">
              Manon Godek
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-7">
            {navLinks.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={[
                    'relative font-[Cinzel] text-[#F2EBD9] text-base tracking-wider transition-opacity duration-200',
                    'after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-[#F2EBD9]',
                    'after:transition-all after:duration-300',
                    isActive(to)
                      ? 'opacity-100 after:w-full'
                      : 'opacity-70 hover:opacity-100 after:w-0 hover:after:w-full',
                  ].join(' ')}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop right: socials + lang */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href="https://instagram.com/manongodek/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F2EBD9] opacity-70 hover:opacity-100 hover:scale-110 transition-all duration-200"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://www.tiktok.com/@manongodek"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F2EBD9] opacity-70 hover:opacity-100 hover:scale-110 transition-all duration-200"
              aria-label="TikTok"
            >
              <TikTokIcon />
            </a>
            <a
              href="https://x.com/_pa_non"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F2EBD9] opacity-70 hover:opacity-100 hover:scale-110 transition-all duration-200"
              aria-label="X (Twitter)"
            >
              <XIcon />
            </a>

            <span className="w-px h-4 bg-[#F2EBD9]/20" />
            {/* Language switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(o => !o)}
                className="flex items-center gap-1 font-[Cinzel] text-[#F2EBD9] text-sm opacity-70 hover:opacity-100 transition-opacity"
                aria-expanded={langOpen}
                aria-haspopup="listbox"
              >
                {lang.toUpperCase()}
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="currentColor"
                  className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  <path
                    d="M1 3l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              {langOpen && (
                <ul
                  role="listbox"
                  className="absolute right-0 mt-2 bg-[#0b0914] border border-[#F2EBD9]/15 rounded shadow-lg overflow-hidden"
                >
                  {languages.map(({ value, label }) => (
                    <li key={value}>
                      <button
                        role="option"
                        aria-selected={lang === value}
                        onClick={() => {
                          setLang(value);
                          setLangOpen(false);
                        }}
                        className={[
                          'w-full px-4 py-2 text-left font-[Cinzel] text-sm text-[#F2EBD9] transition-colors',
                          lang === value
                            ? 'opacity-100 bg-[#F2EBD9]/10'
                            : 'opacity-60 hover:opacity-100 hover:bg-[#F2EBD9]/5',
                        ].join(' ')}
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Mobile: lang switcher + hamburger */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
              className="font-[Cinzel] text-[#F2EBD9]/60 hover:text-[#F2EBD9] text-sm transition-colors"
              aria-label={t.switchLanguage}
            >
              {lang === 'en' ? 'FR' : 'EN'}
            </button>
            <button
              onClick={() => setMenuOpen(o => !o)}
              className="text-[#F2EBD9] opacity-70 hover:opacity-100 transition-opacity p-1"
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                // X icon
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="4" y1="4" x2="20" y2="20" />
                  <line x1="20" y1="4" x2="4" y2="20" />
                </svg>
              ) : (
                // Hamburger icon
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile fullscreen overlay */}
      <div
        className={[
          'fixed inset-0 z-40 bg-[#0b0914] flex flex-col items-center justify-center gap-0 md:hidden',
          'transition-opacity duration-300',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        ].join(' ')}
        aria-hidden={!menuOpen}
      >
        {/* Nav links */}
        <ul className="flex flex-col items-center gap-8 mb-14">
          {navLinks.map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                onClick={() => setMenuOpen(false)}
                className={[
                  "font-['Pirata_One'] text-4xl tracking-wide transition-opacity duration-200",
                  isActive(to) ? 'text-[#F2EBD9]' : 'text-[#F2EBD9]/50 hover:text-[#F2EBD9]',
                ].join(' ')}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Social icons */}
        <div className="flex items-center gap-7">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F2EBD9]/50 hover:text-[#F2EBD9] transition-colors"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F2EBD9]/50 hover:text-[#F2EBD9] transition-colors"
            aria-label="TikTok"
          >
            <TikTokIcon />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F2EBD9]/50 hover:text-[#F2EBD9] transition-colors"
            aria-label="X"
          >
            <XIcon />
          </a>
        </div>
      </div>
    </>
  );
}
