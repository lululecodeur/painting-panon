import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';
import WaveDivider from '../components/WaveDivider';

const previewPaintings = [
  { id: 10, title: 'Strafangin' },
  { id: 20, title: 'Le Songe' },
  { id: 30, title: 'Memento' },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function Home() {
  const { lang } = useLanguage();
  const t = translations[lang].home;

  const gridRef   = useReveal();
  const teaserRef = useReveal();

  return (
    <main className="bg-[#0b0914] text-[#F2EBD9]">

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-[#0b0914]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f2e] via-[#110c1e] to-[#0b0914]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0914]/30 via-transparent to-[#0b0914]" />

        <div className="relative z-10 flex flex-col items-center gap-7">
          <h1 className="fade-in-up delay-1 font-['Pirata_One'] text-[#F2EBD9] text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none tracking-wide drop-shadow-lg">
            Manon Godek
          </h1>
          <p className="fade-in-up delay-2 font-[Montserrat] italic text-[#F2EBD9]/60 text-lg sm:text-xl tracking-widest">
            {t.subtitle}
          </p>
          <div className="fade-in-up delay-3 flex flex-col sm:flex-row items-center gap-4 mt-4">
            <Link
              to="/about"
              className="font-[Montserrat] text-[#0b0914] bg-[#F2EBD9] rounded-full px-10 py-3.5 text-xs uppercase tracking-widest font-semibold hover:scale-105 hover:bg-white transition-all duration-300"
            >
              {t.about}
            </Link>
            <Link
              to="/portfolio"
              className="font-[Montserrat] text-[#F2EBD9] border border-[#F2EBD9]/40 rounded-full px-10 py-3.5 text-xs uppercase tracking-widest font-semibold hover:scale-105 hover:border-[#F2EBD9] hover:bg-[#F2EBD9]/5 transition-all duration-300"
            >
              {t.portfolio}
            </Link>
          </div>
        </div>

        <div className="fade-in-up delay-4 absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="font-[Montserrat] text-[0.65rem] uppercase tracking-[0.3em]">{t.scroll}</span>
          <div className="w-px h-10 bg-[#F2EBD9] animate-pulse" />
        </div>
      </section>

      {/* Wave: hero → gallery */}
      <WaveDivider color="#100d1c" />

      {/* ── Painting preview grid ─────────────────────────────────────── */}
      <section className="bg-[#100d1c] px-6 pt-4 pb-20">
        <div ref={gridRef} className="reveal max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {previewPaintings.map(({ id, title }, i) => (
              <Link
                key={id}
                to="/portfolio"
                className="group relative overflow-hidden aspect-[3/4] block"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <img
                  src={`https://picsum.photos/seed/${id}/600/800`}
                  alt={title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0914]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                  <span className="font-['Pirata_One'] text-[#F2EBD9] text-xl">{title}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <Link
              to="/portfolio"
              className="font-[Montserrat] text-[#F2EBD9]/70 hover:text-[#F2EBD9] text-xs uppercase tracking-widest border-b border-[#F2EBD9]/20 hover:border-[#F2EBD9]/60 pb-1 transition-all duration-200"
            >
              {t.viewPortfolio} →
            </Link>
          </div>
        </div>
      </section>

      {/* Wave: gallery → teaser */}
      <WaveDivider color="#0d0b18" flip />

      {/* ── Artist teaser ─────────────────────────────────────────────── */}
      <section className="bg-[#0d0b18] px-6 pt-4 pb-32">
        <div ref={teaserRef} className="reveal max-w-xl mx-auto text-center flex flex-col gap-6">
          <h2 className="font-['Pirata_One'] text-[#F2EBD9] text-4xl sm:text-5xl">
            {t.discoverTitle}
          </h2>
          <p className="font-[Montserrat] text-[#F2EBD9]/55 text-sm leading-relaxed tracking-wide">
            {t.discoverText}
          </p>
          <div>
            <Link
              to="/about"
              className="font-[Montserrat] text-[#0b0914] bg-[#F2EBD9] hover:bg-white hover:scale-105 transition-all duration-300 rounded-full px-10 py-3.5 text-xs uppercase tracking-widest font-semibold inline-block"
            >
              {t.discoverCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Wave: teaser → footer */}
      <WaveDivider color="#0b0914" />

    </main>
  );
}
