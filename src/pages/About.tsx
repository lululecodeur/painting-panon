import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';
import WaveDivider from '../components/WaveDivider';

export default function About() {
  const { lang } = useLanguage();
  const t = translations[lang].about;

  return (
    <main className="text-[#F2EBD9]">

      {/* ── Main content ──────────────────────────────────────────────── */}
      <section className="bg-[#0b0914] px-6 pt-24 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 xl:gap-28 items-start">

            {/* Left — text */}
            <div className="flex-1 flex flex-col gap-10">
              <h1 className="font-['Pirata_One'] text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-[#F2EBD9]">
                {t.title[0]}
                <br />
                {t.title[1]}
              </h1>

              <p className="font-[Montserrat] text-[#F2EBD9]/90 text-base sm:text-lg leading-relaxed border-l-2 border-[#F2EBD9]/20 pl-5 italic">
                {t.intro}
              </p>

              <div className="flex flex-col gap-6 font-[Montserrat] text-[#F2EBD9]/65 text-[0.95rem] leading-[1.85] max-w-xl">
                <p>{t.p1}</p>
                <p>{t.p2}</p>
                <p>
                  {t.p3before}
                  <span className="text-[#F2EBD9]/90 italic">{t.loveAndGrief}</span>
                  {t.p3after}
                </p>
                <p>{t.p4}</p>
              </div>
            </div>

            {/* Right — portrait placeholder */}
            <div className="w-full lg:w-72 xl:w-88 shrink-0">
              <div className="w-full aspect-[3/4] bg-gradient-to-b from-[#1a0f2e] via-[#13102a] to-[#0b0914] flex items-center justify-center border border-[#F2EBD9]/5">
                <span className="text-[#F2EBD9]/10 text-xs uppercase tracking-[0.4em] font-[Montserrat]">
                  {t.portrait}
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Wave: content → CTA */}
      <WaveDivider color="#100d1c" />

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="bg-[#100d1c] px-6 pt-6 pb-28">
        <div className="flex justify-center">
          <Link
            to="/portfolio"
            className="font-[Montserrat] text-[#0b0914] bg-[#F2EBD9] hover:bg-white transition-all duration-300 hover:scale-105 rounded-full px-12 py-4 text-sm uppercase tracking-widest font-semibold"
          >
            {t.cta}
          </Link>
        </div>
      </section>

      {/* Wave: CTA → footer */}
      <WaveDivider color="#0b0914" flip />

    </main>
  );
}
