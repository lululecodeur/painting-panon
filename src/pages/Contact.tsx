import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

const inputClass =
  'w-full bg-[#4a0404] text-[#F2EBD9] placeholder-[#F2EBD9]/30 rounded-lg px-4 py-3 text-sm font-[Montserrat] outline-none focus:ring-1 focus:ring-[#F2EBD9]/20 transition-shadow';

const labelClass = 'font-[Cinzel] text-[#F2EBD9]/80 text-base';

export default function Contact() {
  const { lang } = useLanguage();
  const t = translations[lang].contact;

  const [fields, setFields] = useState({
    firstName: '',
    lastName: '',
    email: '',
    request: '',
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!fields.firstName || !fields.email || !fields.request) return;
    console.log('Contact form submitted', fields);
    setSent(true);
  };

  return (
    <main className="bg-[#0b0914] text-[#F2EBD9] min-h-screen px-6 py-24">
      <div className="max-w-2xl mx-auto flex flex-col gap-10">

        {/* Header */}
        <div className="flex flex-col gap-3 text-center">
          <h1 className="font-['Pirata_One'] text-5xl sm:text-6xl md:text-7xl leading-tight text-[#F2EBD9]">
            {t.title}
          </h1>
          <p className="font-[Montserrat] italic text-[#F2EBD9]/50 text-base tracking-wide">
            {t.subtitle}
          </p>
        </div>

        {sent ? (
          <div className="text-center py-16 flex flex-col gap-4">
            <span className="text-[#F2EBD9]/20 text-5xl">✦</span>
            <p className="font-['Pirata_One'] text-2xl text-[#F2EBD9]/70">{t.sentTitle}</p>
            <p className="font-[Montserrat] text-[#F2EBD9]/40 text-sm">{t.sentSub}</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">

            {/* Name row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 flex flex-col gap-2">
                <label className={labelClass}>{t.firstName}</label>
                <input
                  className={inputClass}
                  type="text"
                  name="firstName"
                  placeholder={t.firstNamePlaceholder}
                  value={fields.firstName}
                  onChange={handleChange}
                />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className={labelClass}>{t.lastName}</label>
                <input
                  className={inputClass}
                  type="text"
                  name="lastName"
                  placeholder={t.lastNamePlaceholder}
                  value={fields.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className={labelClass}>{t.email}</label>
              <input
                className={inputClass}
                type="email"
                name="email"
                placeholder={t.emailPlaceholder}
                value={fields.email}
                onChange={handleChange}
              />
            </div>

            {/* Request */}
            <div className="flex flex-col gap-2">
              <label className={labelClass}>{t.request}</label>
              <textarea
                className={`${inputClass} resize-none h-40`}
                name="request"
                placeholder={t.requestPlaceholder}
                value={fields.request}
                onChange={handleChange}
              />
            </div>

            {/* Submit */}
            <div className="flex justify-center pt-4">
              <div
                role="button"
                tabIndex={0}
                onClick={handleSubmit}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                className="font-[Montserrat] text-[#F2EBD9] bg-[#4a0404] hover:bg-[#6b0606] transition-colors duration-200 rounded-full px-14 py-4 text-sm uppercase tracking-widest font-semibold cursor-pointer select-none"
              >
                {t.send}
              </div>
            </div>

          </div>
        )}

      </div>
    </main>
  );
}
