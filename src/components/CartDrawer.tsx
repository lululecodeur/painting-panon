import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

const badgePopStyle = `
@keyframes badge-pop {
  0%   { transform: scale(0.4); }
  65%  { transform: scale(1.35); }
  100% { transform: scale(1); }
}
.badge-pop { animation: badge-pop 0.35s ease-out; }
`;

export default function CartDrawer() {
  const { cart, removeFromCart } = useCart();
  const { lang } = useLanguage();
  const t = translations[lang].cart;
  const [open, setOpen] = useState(false);

  if (cart.length === 0) return null;

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <>
      <style>{badgePopStyle}</style>
      {/* Floating cart button */}
      <button
        onClick={() => setOpen(true)}
        aria-label={t.open}
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-[#F2EBD9] text-[#0b0914] flex items-center justify-center shadow-lg hover:bg-[#d9d2c0] active:scale-95 transition-all duration-200"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <span
          key={cart.length}
          className="badge-pop absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#0b0914] text-[#F2EBD9] text-[10px] font-semibold font-[Montserrat] flex items-center justify-center border border-[#F2EBD9]/30"
        >
          {cart.length}
        </span>
      </button>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={[
          'fixed top-0 left-0 z-50 h-full w-80 bg-[#0b0914] border-r border-[#F2EBD9]/10 flex flex-col transition-transform duration-300 ease-in-out',
          open ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#F2EBD9]/10">
          <h2 className="font-['Pirata_One'] text-2xl text-[#F2EBD9]">{t.title}</h2>
          <button
            onClick={() => setOpen(false)}
            aria-label={t.close}
            className="text-[#F2EBD9]/50 hover:text-[#F2EBD9] transition-colors text-xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
          {cart.map(({ id, title, price, imageUrl }) => (
            <div key={id} className="group/row flex gap-3 items-center rounded-md px-2 -mx-2 py-2 hover:bg-[#F2EBD9]/8 transition-colors duration-150">
              <img
                src={imageUrl}
                alt={title}
                className="w-14 h-16 object-cover shrink-0 grayscale"
              />
              <div className="flex-1 min-w-0">
                <p className="font-['Pirata_One'] text-base text-[#F2EBD9] leading-snug truncate">
                  {title}
                </p>
                <p className="font-[Montserrat] text-xs text-[#F2EBD9]/50 mt-0.5">
                  €{price.toLocaleString('fr-FR')}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(id)}
                aria-label={`${t.remove} ${title}`}
                className="opacity-20 group-hover/row:opacity-60 hover:!opacity-100 text-[#F2EBD9] transition-all duration-150 text-sm shrink-0 cursor-pointer p-1 rounded hover:bg-[#F2EBD9]/10"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="px-6 py-5 border-t border-[#F2EBD9]/20">
          <div className="flex items-baseline justify-between">
            <span className="font-['Pirata_One'] text-lg text-[#F2EBD9]/50">
              {t.total}
            </span>
            <span className="font-['Pirata_One'] text-2xl text-[#F2EBD9]">
              €{total.toLocaleString('fr-FR')}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
