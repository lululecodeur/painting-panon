import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';
import allPaintings from '../data/paintings';
import type { Painting } from '../data/paintings';
import { useCart } from '../context/CartContext';

function ZoomLightbox({ products, index, onNavigate, onClose, lang }: { products: (Painting & { soldOut: boolean })[]; index: number; onNavigate: (i: number) => void; onClose: () => void; lang: 'en' | 'fr' }) {
  const { imageUrl, title } = products[index];
  const tShop = translations[lang].shop;
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') { setScale(1); setPos({ x: 0, y: 0 }); onNavigate((index - 1 + products.length) % products.length); }
      if (e.key === 'ArrowRight') { setScale(1); setPos({ x: 0, y: 0 }); onNavigate((index + 1) % products.length); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNavigate, index, products.length]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setScale(prev => {
        const next = Math.min(4, Math.max(1, prev - e.deltaY * 0.003));
        if (next <= 1) { setPos({ x: 0, y: 0 }); return 1; }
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 px-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label={tShop.close}
        style={{ fontFamily: "'Pirata One', cursive", background: 'none', border: 'none', cursor: 'pointer' }}
        className="absolute top-4 right-6 text-6xl leading-none select-none text-[#F2EBD9] opacity-60 hover:opacity-100 transition-opacity duration-200"
      >
        ×
      </button>
      {/* Prev arrow */}
      <button
        onClick={(e) => { e.stopPropagation(); setScale(1); setPos({ x: 0, y: 0 }); onNavigate((index - 1 + products.length) % products.length); }}
        aria-label={tShop.previous}
        style={{ fontFamily: "'Pirata One', cursive", background: 'none', border: 'none', cursor: 'pointer' }}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-6xl text-[#F2EBD9]/60 hover:text-[#F2EBD9] hover:scale-110 transition-all duration-200 select-none"
      >
        {'<'}
      </button>
      {/* Next arrow */}
      <button
        onClick={(e) => { e.stopPropagation(); setScale(1); setPos({ x: 0, y: 0 }); onNavigate((index + 1) % products.length); }}
        aria-label={tShop.next}
        style={{ fontFamily: "'Pirata One', cursive", background: 'none', border: 'none', cursor: 'pointer' }}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-6xl text-[#F2EBD9]/60 hover:text-[#F2EBD9] hover:scale-110 transition-all duration-200 select-none"
      >
        {'>'}
      </button>
      <div
        ref={containerRef}
        className="flex items-center justify-center w-full h-full"
        style={{ touchAction: 'none', overflow: 'hidden' }}
      >
        <div onClick={(e) => e.stopPropagation()}>
          <img
            src={imageUrl}
            alt={title}
            draggable={false}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            style={{
              maxHeight: '85vh',
              maxWidth: '85vw',
              objectFit: 'contain',
              transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
              transformOrigin: 'center center',
              transition: isDragging ? 'none' : 'transform 0.15s ease-out',
              cursor,
              userSelect: 'none',
              display: 'block',
            }}
          />
        </div>
      </div>
    </div>
  );
}

const products = allPaintings
  .filter((p) => p.category === 'shop' || p.category === 'both')
  .map((p) => ({ ...p, soldOut: !p.available }));

export default function Shop() {
  const { lang } = useLanguage();
  const t = translations[lang].shop;
  const { cart, addToCart } = useCart();
  const isInCart = (id: number) => cart.some((p) => p.id === id);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleAdd = (painting: Painting, soldOut: boolean) => {
    if (soldOut) return;
    addToCart(painting);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(painting.title);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  };

  return (
    <>
    <main className="bg-[#0b0914] text-[#F2EBD9] min-h-screen px-6 py-24">
      <div className="max-w-5xl mx-auto flex flex-col gap-14">

        {/* Header */}
        <div className="flex flex-col gap-3 text-center">
          <h1 className="font-['Pirata_One'] text-5xl sm:text-6xl md:text-7xl leading-tight">
            {t.title}
          </h1>
          <p className="font-[Montserrat] italic text-[#F2EBD9]/45 text-sm tracking-widest">
            {t.subtitle}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
          {products.map((product, i) => {
            const { id, title, medium, dimensions, price, soldOut, imageUrl } = product;
            const isAdded = isInCart(id);
            return (
              <article
                key={id}
                className="cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
              >
                {/* Image + hover overlay */}
                <div
                  className="relative w-full overflow-hidden aspect-[4/5] bg-[#13102a] group"
                  onClick={() => setSelectedIndex(i)}
                >
                  <img
                    src={imageUrl}
                    alt={title}
                    className={[
                      'w-full h-full object-cover transition-all duration-300 ease-in-out',
                      soldOut ? 'grayscale-[40%] opacity-80' : '',
                    ].join(' ')}
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-6 text-center">
                    <h2 className="font-['Pirata_One'] text-2xl text-[#F2EBD9] leading-snug">
                      {title}
                    </h2>
                    <p className="font-[Montserrat] text-[#F2EBD9]/70 text-xs tracking-wider">
                      {medium} — {dimensions}
                    </p>
                    <span className={[
                      'font-[Montserrat] text-base font-semibold',
                      soldOut ? 'text-[#F2EBD9]/40 line-through' : 'text-[#F2EBD9]',
                    ].join(' ')}>
                      €{price.toLocaleString('fr-FR')}
                    </span>
                    {soldOut ? (
                      <span className="font-[Montserrat] text-xs uppercase tracking-widest text-[#F2EBD9]/40">
                        {t.soldOut}
                      </span>
                    ) : (
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={(e) => { e.stopPropagation(); handleAdd(product, soldOut); }}
                        onKeyDown={(e) => e.key === 'Enter' && handleAdd(product, soldOut)}
                        className={[
                          'font-[Montserrat] text-xs uppercase tracking-widest font-semibold rounded-full px-8 py-3 transition-all duration-200 select-none',
                          isAdded
                            ? 'bg-[#F2EBD9]/20 text-[#F2EBD9]/60 cursor-default'
                            : 'bg-[#F2EBD9] text-[#0b0914] cursor-pointer hover:bg-[#d9d2c0] active:scale-95',
                        ].join(' ')}
                      >
                        {isAdded ? t.added : t.addToCart}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </main>
    {selectedIndex !== null && (
      <ZoomLightbox
        products={products}
        index={selectedIndex}
        onNavigate={setSelectedIndex}
        onClose={() => setSelectedIndex(null)}
        lang={lang}
      />
    )}
    <div
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: '50%',
        transform: `translateX(-50%) translateY(${toast ? '0' : '1.5rem'})`,
        opacity: toast ? 1 : 0,
        transition: 'opacity 0.25s ease, transform 0.25s ease',
        pointerEvents: 'none',
        zIndex: 100,
        background: '#F2EBD9',
        color: '#0b0914',
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        padding: '0.65rem 1.4rem',
        borderRadius: '9999px',
        whiteSpace: 'nowrap',
      }}
    >
      {toast} {t.addedToCart}
    </div>
    </>
  );
}
