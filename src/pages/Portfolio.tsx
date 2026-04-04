import { useState, useEffect, useCallback, useRef } from 'react';
import allPaintings, { type Painting } from '../data/paintings';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

const paintings = allPaintings.filter(p => p.category === 'portfolio' || p.category === 'both');

function Lightbox({
  paintings,
  index,
  onNavigate,
  onClose,
}: {
  paintings: Painting[];
  index: number;
  onNavigate: (i: number) => void;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const tPortfolio = translations[lang].portfolio;
  const painting = paintings[index];
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        setScale(1);
        setPos({ x: 0, y: 0 });
        onNavigate((index - 1 + paintings.length) % paintings.length);
      }
      if (e.key === 'ArrowRight') {
        setScale(1);
        setPos({ x: 0, y: 0 });
        onNavigate((index + 1) % paintings.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNavigate, index, paintings.length]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Non-passive wheel listener so preventDefault works
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setScale(prev => {
        const next = Math.min(4, Math.max(1, prev - e.deltaY * 0.003));
        if (next <= 1) {
          setPos({ x: 0, y: 0 });
          return 1;
        }
        return next;
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLImageElement>) => {
    if (scale <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLImageElement>) => {
    if (!isDragging) return;
    setPos(prev => ({ x: prev.x + e.movementX, y: prev.y + e.movementY }));
  };
  const handlePointerUp = () => setIsDragging(false);

  const ZOOM_CURSOR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='10' cy='10' r='7' stroke='white' stroke-width='1.5' fill='none'/%3E%3Cline x1='16' y1='16' x2='20' y2='20' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3Cline x1='10' y1='19' x2='10' y2='23' stroke='white' stroke-width='1.5' stroke-linecap='round'/%3E%3Cpolyline points='8,20.5 10,19 12,20.5' stroke='white' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpolyline points='8,21.5 10,23 12,21.5' stroke='white' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") 12 12, zoom-in`;
  const cursor = isDragging ? 'grabbing' : scale > 1 ? 'grab' : ZOOM_CURSOR;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 animate-fadeIn px-4"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label={tPortfolio.close}
        style={{
          fontFamily: "'Pirata One', cursive",
          background: 'none',
          border: 'none',
          cursor: 'pointer',
        }}
        className="absolute top-4 right-6 text-6xl leading-none select-none text-[#F2EBD9] opacity-60 hover:opacity-100 transition-opacity duration-200"
      >
        ×
      </button>
      {/* Prev arrow */}
      <button
        onClick={e => {
          e.stopPropagation();
          setScale(1);
          setPos({ x: 0, y: 0 });
          onNavigate((index - 1 + paintings.length) % paintings.length);
        }}
        aria-label={tPortfolio.previous}
        style={{
          fontFamily: "'Pirata One', cursive",
          background: 'none',
          border: 'none',
          cursor: 'pointer',
        }}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-6xl text-[#F2EBD9]/60 hover:text-[#F2EBD9] hover:scale-110 transition-all duration-200 select-none"
      >
        {'<'}
      </button>
      {/* Next arrow */}
      <button
        onClick={e => {
          e.stopPropagation();
          setScale(1);
          setPos({ x: 0, y: 0 });
          onNavigate((index + 1) % paintings.length);
        }}
        aria-label={tPortfolio.next}
        style={{
          fontFamily: "'Pirata One', cursive",
          background: 'none',
          border: 'none',
          cursor: 'pointer',
        }}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-6xl text-[#F2EBD9]/60 hover:text-[#F2EBD9] hover:scale-110 transition-all duration-200 select-none"
      >
        {'>'}
      </button>

      {/* Content */}
      <div
        ref={containerRef}
        className="flex flex-col items-center gap-5 max-w-3xl w-full"
        onClick={e => e.stopPropagation()}
        style={{ touchAction: 'none', overflow: 'hidden' }}
      >
        <img
          src={painting.imageUrl}
          alt={painting.title}
          draggable={false}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{
            maxHeight: '75vh',
            width: 'auto',
            objectFit: 'contain',
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 0.15s ease-out',
            cursor,
            userSelect: 'none',
          }}
        />
        <div
          className="text-center"
          style={{ opacity: scale > 1 ? 0 : 1, transition: 'opacity 0.2s' }}
        >
          <h2 className="font-['Pirata_One'] text-[#F2EBD9] text-2xl sm:text-3xl">
            {painting.title}
          </h2>
          <p className="font-[Montserrat] text-[#F2EBD9]/45 text-xs tracking-widest mt-1">
            {painting.medium} — {painting.dimensions}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const { lang } = useLanguage();
  const tPortfolio = translations[lang].portfolio;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const close = useCallback(() => setSelectedIndex(null), []);

  return (
    <main className="bg-[#0b0914] text-[#F2EBD9] min-h-screen">
      {/* Hero title — marquee band */}
      <div className="pt-16 pb-4 select-none overflow-hidden" style={{ animation: 'heroFadeIn 1.2s ease-in both' }}>
        <style>{`
          @keyframes heroFadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        `}</style>
        <div className="flex" style={{ animation: 'marquee 18s linear infinite', width: 'max-content' }}>
          {[...Array(8)].map((_, i) => (
            <span key={i} className="flex items-center" style={{ width: '50vw' }}>
              <span
                style={{
                  fontFamily: "'Pirata One', cursive",
                  fontSize: 'clamp(60px, 12vw, 160px)',
                  color: '#F2EBD9',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                Portfolio
              </span>
              <span className="flex flex-1 justify-center items-center">
                <img src="/EyeHighlight2-removebg-preview.png" alt="" className="h-72 w-auto object-contain opacity-80" />
              </span>
            </span>
          ))}
        </div>
        <p className="font-[Cinzel] text-[#F2EBD9]/60 text-sm tracking-wide mt-12 text-center">
          {tPortfolio.subtitle}
        </p>
      </div>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
          {paintings.map((painting, i) => {
            const { id, title, medium, dimensions } = painting;
            return (
              <article
                key={id}
                className="group cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.03]"
                onClick={() => setSelectedIndex(i)}
              >
                {/* Image + overlay */}
                <div className="relative w-full overflow-hidden aspect-[4/5] bg-[#13102a]">
                  <img
                    src={painting.imageUrl}
                    alt={title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                    loading="lazy"
                  />
                  {/* Hover overlay — centered, fades in */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <div className="text-center px-4">
                      <p className="font-['Pirata_One'] text-[#F2EBD9] text-xl leading-snug">
                        {title}
                      </p>
                      <p className="font-[Montserrat] text-[#F2EBD9]/75 text-xs tracking-wider mt-1">
                        {medium} — {dimensions}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <Lightbox
          paintings={paintings}
          index={selectedIndex}
          onNavigate={setSelectedIndex}
          onClose={close}
        />
      )}
    </main>
  );
}
