import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

const faqs = [
  {
    q: 'What medium do you use?',
    a: "I work with Winsor&Newton Artist oil paint/linseed oil and Gamblin gel solvant. I often use a base of oil paint or acrylics right on my dry gesso layers.",
    image: '/SunHighlight2-removebg-preview.png',
  },
  {
    q: 'What support are you using?',
    a: "I almost always work on basic white linen canvas.\n\nEach piece is carefully prepped with several layers of gesso.\n\nFor smaller/occasional pieces such as cards, tiny posters, I may use canvas pad (300g, A4).",
    image: '/RavenHighlight-removebg-preview.png',
  },
  {
    q: 'Are your commissions open?',
    a: "My commissions are open. If you have any question, you can directly send me a message or go through the commission form. I'll always try to answer you as quickly as possible, or to update it on my socials.",
    image: '/EyeHighlight2-removebg-preview.png',
  },
  {
    q: 'How long does it take to make my commission?',
    a: "Commissions usually take from a week to a few months to complete, depending on both size and complexity, + 3-4 weeks for the drying process.\n\nIf you're willing to know how much time your artwork will take, please submit your idea here and I'll answer you as fast as possible.",
    image: '/SparkHighlight-removebg-preview.png',
  },
  {
    q: 'What are your prices?',
    a: "Price depends on size and complexity of the artwork you're commissioning.",
    image: '/WingHighlights-removebg-preview.png',
  },
  {
    q: 'May I repost your work?',
    a: "You're allowed to repost my work as long as you mention my instagram account and/or my name. I would prefer if you ask me first tho.\n\nHowever, my art is my own property: you're not allowed to make profit of it/anything related to it.",
    image: null,
  },
];

export default function FAQ() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <main className="bg-[#0b0914] text-[#F2EBD9] min-h-screen">
      {/* Marquee band */}
      <div className="pt-16 pb-4 select-none overflow-hidden" style={{ animation: 'faqFadeIn 1.2s ease-in both' }}>
        <style>{`
          @keyframes faqFadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes faqMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        `}</style>
        <div className="flex" style={{ animation: 'faqMarquee 36s linear infinite', width: 'max-content' }}>
          {[...Array(8)].map((_, i) => (
            <span key={i} className="flex items-center" style={{ width: '60vw' }}>
              <span
                style={{
                  fontFamily: "'Pirata One', cursive",
                  fontSize: 'clamp(28px, 5vw, 64px)',
                  color: '#F2EBD9',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                {t.nav.faq}
              </span>
              <span className="flex flex-1 justify-center items-center">
                <img src="/EyeHighlight2-removebg-preview.png" alt="" className="h-56 w-auto object-contain opacity-80" />
              </span>
            </span>
          ))}
        </div>
        <p className="font-[Cinzel] text-[#F2EBD9]/60 text-sm tracking-wide mt-12 text-center">
          {t.faq.subtitle}
        </p>
      </div>

      {/* FAQ items */}
      <section className="max-w-3xl mx-auto px-6 py-16 flex flex-col gap-0">
        {faqs.map((item, idx) => (
          <div key={idx}>
            {/* Question */}
            <div className="py-10">
              <h2
                className="font-[Cinzel] tracking-widest uppercase text-lg mb-4"
                style={{ color: '#F2EBD9' }}
              >
                {item.q}
              </h2>
              <p className="text-[#F2EBD9]/70 leading-relaxed whitespace-pre-line font-light text-base">
                {item.a}
              </p>
            </div>
            {/* Divider image */}
            {item.image && (
              <div className="flex justify-center py-4 opacity-60">
                <img src={item.image} alt="" className="h-80 w-auto object-contain" />
              </div>
            )}
            {!item.image && idx < faqs.length - 1 && (
              <div className="w-16 h-px bg-[#F2EBD9]/20 mx-auto" />
            )}
          </div>
        ))}
      </section>
    </main>
  );
}
