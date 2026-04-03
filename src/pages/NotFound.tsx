import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

export default function NotFound() {
  const { lang } = useLanguage();
  const t = translations[lang].notFound;

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <p className="font-[Cinzel] text-7xl text-[#F2EBD9]/20 mb-4 select-none">404</p>
      <h1 className="font-[Cinzel] text-2xl text-[#F2EBD9] mb-3">{t.title}</h1>
      <p className="font-[Montserrat] text-[#F2EBD9]/60 text-sm mb-8">{t.subtitle}</p>
      <Link
        to="/"
        className="font-[Cinzel] text-sm text-[#F2EBD9]/80 border border-[#F2EBD9]/20 px-6 py-3 rounded-lg hover:border-[#F2EBD9]/50 hover:text-[#F2EBD9] transition-colors"
      >
        {t.back}
      </Link>
    </div>
  );
}
