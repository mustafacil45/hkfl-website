'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Send, CheckCircle, AlertCircle, ShieldCheck, ChevronDown, CircleHelp } from 'lucide-react';
import JoinOptions, { appTypeHash, type AppType } from '@/components/JoinOptions';
import { useLang } from '@/i18n/useLang';
import { kvkkAydinlatma, kvkkAcikRiza } from '@/i18n/kvkkMentorluk';
import { APPLICATION_ENDPOINT } from '@/lib/site';

type Status = 'idle' | 'sending' | 'success' | 'error';

/**
 * Başvuruların gönderildiği adres: varsayılan olarak Google Sheets'e yazan Apps Script.
 * Yerel Excel sunucusuyla denemek için .env.local'da
 * NEXT_PUBLIC_APPLICATION_ENDPOINT=http://localhost:4000/basvuru tanımlanabilir.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_APPLICATION_ENDPOINT || APPLICATION_ENDPOINT;

const FIRST_GRAD_YEAR = 1999;
const gradYears = (() => {
  const years: number[] = [];
  for (let y = FIRST_GRAD_YEAR; y <= new Date().getFullYear(); y++) years.push(y);
  return years;
})();

/**
 * Menti sınıf seçenekleri. Tabloya bu Türkçe değerler yazılır; ekranda dile göre
 * t.join.form.classYearOptions'daki aynı sıradaki etiket gösterilir.
 */
const CLASS_YEARS = ['Hazırlık', '1. Sınıf', '2. Sınıf', '3. Sınıf', '4. Sınıf', '5. Sınıf', '6. Sınıf', 'Mezun'];

/** /katil#mentor veya /katil#menti ile doğrudan ilgili forma gelinebilir. */
const subscribeHash = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};
const typeFromHash = (hash: string): AppType | null =>
  hash === '#mentor' ? 'mentor' : hash === '#menti' || hash === '#mentee' ? 'mentee' : null;

const emptyForm = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  gradYear: '',
  university: '',
  department: '',
  city: '',
  /** Yalnızca menti. */
  classYear: '',
  /** Yalnızca mentör. */
  sector: '',
  /** Yalnızca mentör, isteğe bağlı. */
  linkedin: '',
  answer: '',
  /** Tek kutucuk: Aydınlatma Metni + Açık Rıza birlikte onaylanır. */
  consent: false,
  /** Bot tuzağı: gizli alan; doluysa başvuru sunucuda reddedilir. */
  website: '',
};

/** Rakam dışını atar; +90 / 0 önekli ya da uluslararası 10–15 haneli numaralar geçerlidir. */
const isValidPhone = (value: string) => {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
};

/** Boş bırakılabilir; doluysa linkedin.com/... biçiminde olmalı. */
const isValidLinkedin = (value: string) => {
  const v = value.trim();
  return !v || /^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/\S+$/i.test(v);
};

/** Program hakkında açılır kapanır bilgi kutuları (SSS görünümünde). */
function ProgramInfo() {
  const { t } = useLang();
  const p = t.join.program;
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto mt-14">
      <div className="text-center mb-5">
        <h2 className="section-label">
          <CircleHelp size={14} />
          {p.title}
        </h2>
      </div>
      <div className="flex flex-col gap-3">
        {p.items.map((item, i) => {
          const expanded = open === i;
          return (
            <div key={item.q} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <button
                type="button"
                id={`program-btn-${i}`}
                aria-expanded={expanded}
                aria-controls={`program-panel-${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
              >
                <span className="font-semibold text-gray-900">{item.q}</span>
                <ChevronDown
                  size={20}
                  className={`flex-shrink-0 text-[#0f2342] transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    id={`program-panel-${i}`}
                    role="region"
                    aria-labelledby={`program-btn-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <ol className="list-decimal pl-10 pr-5 pb-5 space-y-2 text-gray-600 text-sm md:text-base leading-relaxed marker:font-semibold marker:text-[#0f2342]">
                      {item.a.map((line) => <li key={line}>{line}</li>)}
                    </ol>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function KatilClient() {
  const { t, lang } = useLang();
  const j = t.join;
  const f = j.form;

  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash, () => '');
  const [picked, setPicked] = useState<AppType | null>(null);
  const hashType = typeFromHash(hash);
  const type = picked ?? hashType;
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>('idle');
  const [phoneError, setPhoneError] = useState(false);
  const [linkedinError, setLinkedinError] = useState(false);
  const [kvkkOpen, setKvkkOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  // Ana sayfadaki kartlardan /katil#mentor gibi bir adresle gelindiyse forma kaydır.
  useEffect(() => {
    if (hashType) formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hashType]);

  const choose = (next: AppType) => {
    if (next !== type) {
      setForm(emptyForm);
      setStatus('idle');
      setPhoneError(false);
      setLinkedinError(false);
      setKvkkOpen(false);
    }
    setPicked(next);
    history.replaceState(null, '', `#${appTypeHash[next]}`);
    // Form açıldıktan sonra kaydır.
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm((prev) => ({ ...prev, [name]: e.target.type === 'checkbox' ? checked : value }));
    if (name === 'phone') setPhoneError(false);
    if (name === 'linkedin') setLinkedinError(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!type) return;
    const phoneOk = isValidPhone(form.phone);
    const linkedinOk = type !== 'mentor' || isValidLinkedin(form.linkedin);
    setPhoneError(!phoneOk);
    setLinkedinError(!linkedinOk);
    if (!phoneOk || !linkedinOk) {
      document.getElementById(phoneOk ? 'linkedin' : 'phone')?.focus();
      return;
    }
    setStatus('sending');
    try {
      // text/plain: tarayıcı ön kontrol (CORS preflight) isteği göndermez.
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          type,
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          gradYear: form.gradYear,
          university: form.university.trim(),
          department: form.department.trim(),
          city: form.city.trim(),
          classYear: type === 'mentee' ? form.classYear : '',
          sector: type === 'mentor' ? form.sector.trim() : '',
          linkedin: type === 'mentor' ? form.linkedin.trim() : '',
          answer: form.answer.trim(),
          // Sunucu iki onayı ayrı sütunlara yazıyor; tek kutucuk ikisini birden karşılar.
          consentNotice: form.consent,
          consentExplicit: form.consent,
          lang,
          website: form.website,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error ?? `HTTP ${res.status}`);
      setStatus('success');
      setForm(emptyForm);
    } catch (error) {
      console.error('Başvuru gönderilemedi:', error);
      setStatus('error');
    }
  };

  const required = <span style={{ color: '#0f2342' }} aria-label={f.required}>*</span>;

  return (
    <>
      {/* ── Page Hero ── */}
      <section
        className="relative pt-36 sm:pt-44 lg:pt-60 pb-20 sm:pb-28 lg:pb-32 overflow-hidden flex items-center min-h-[460px]"
        style={{ background: 'url("/students-bg.jpeg") center/cover no-repeat' }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(255, 255, 255, 0.92)' }} />
        <div className="container-custom relative z-10 text-center w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center justify-center gap-2 bg-[#0f2342]/10 text-[#0f2342] border border-[#0f2342]/20 px-4 py-1.5 rounded-md text-xs font-bold uppercase mb-6 max-w-full text-center">
              <UserPlus size={14} /> {j.hero.label}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
              {j.hero.title}
            </h1>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {j.hero.text}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Seçenekler ── */}
      <section className="section-padding" style={{ paddingBottom: type ? '2rem' : undefined }}>
        <div className="container-custom">
          <JoinOptions onSelect={choose} selected={type} />
          <ProgramInfo />
        </div>
      </section>

      {/* ── Başvuru formu ── */}
      <AnimatePresence mode="wait">
        {type && (
          <motion.section
            key={type}
            id="basvuru-formu"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="pb-24 scroll-mt-24"
          >
            <div ref={formRef} className="container-custom scroll-mt-24">
              <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 md:p-10">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">{f.subtitle}</div>
                <h2 className="font-display text-3xl font-bold text-gray-900 mb-8">{f.titles[type]}</h2>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12 gap-4"
                  >
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: 'rgba(5,150,105,0.1)' }}>
                      <CheckCircle size={32} style={{ color: '#059669' }} />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xl">{f.successTitle}</h3>
                    <p className="text-gray-500 max-w-md">{f.successText}</p>
                    <button type="button" onClick={() => setStatus('idle')} className="btn-primary mt-4">
                      {f.newApplication}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Bot tuzağı: kullanıcılar görmez, botlar doldurur. */}
                    <input type="text" name="website" value={form.website} onChange={handleChange}
                      tabIndex={-1} autoComplete="off" aria-hidden="true"
                      className="absolute -left-[9999px] w-px h-px opacity-0" />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1.5">
                          {f.firstName} {required}
                        </label>
                        <input id="firstName" name="firstName" type="text" required maxLength={60} autoComplete="given-name"
                          value={form.firstName} onChange={handleChange} className="form-input" />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1.5">
                          {f.lastName} {required}
                        </label>
                        <input id="lastName" name="lastName" type="text" required maxLength={60} autoComplete="family-name"
                          value={form.lastName} onChange={handleChange} className="form-input" />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                          {f.phone} {required}
                        </label>
                        <input id="phone" name="phone" type="tel" required maxLength={20} autoComplete="tel" inputMode="tel"
                          value={form.phone} onChange={handleChange} placeholder={f.phonePlaceholder}
                          aria-invalid={phoneError} aria-describedby={phoneError ? 'phone-error' : undefined}
                          className="form-input" style={phoneError ? { borderColor: '#dc2626' } : undefined} />
                        {phoneError && (
                          <p id="phone-error" className="text-red-600 text-xs mt-1.5">{f.phoneInvalid}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                          {f.email} {required}
                        </label>
                        <input id="email" name="email" type="email" required maxLength={120} autoComplete="email"
                          value={form.email} onChange={handleChange} placeholder={f.emailPlaceholder} className="form-input" />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="gradYear" className="block text-sm font-medium text-gray-700 mb-1.5">
                          {f.gradYear} {required}
                        </label>
                        <select id="gradYear" name="gradYear" required value={form.gradYear} onChange={handleChange} className="form-input">
                          <option value="">{f.gradYearPlaceholder}</option>
                          {gradYears.map((y) => (
                            <option key={y} value={y}>{y}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1.5">
                          {f.city} {required}
                        </label>
                        <input id="city" name="city" type="text" required maxLength={60} autoComplete="address-level2"
                          value={form.city} onChange={handleChange} placeholder={f.cityPlaceholder} className="form-input" />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="university" className="block text-sm font-medium text-gray-700 mb-1.5">
                          {f.university} {required}
                        </label>
                        <input id="university" name="university" type="text" required maxLength={120}
                          value={form.university} onChange={handleChange} placeholder={f.universityPlaceholder} className="form-input" />
                      </div>
                      <div>
                        <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1.5">
                          {f.department} {required}
                        </label>
                        <input id="department" name="department" type="text" required maxLength={120}
                          value={form.department} onChange={handleChange} placeholder={f.departmentPlaceholder} className="form-input" />
                      </div>
                    </div>

                    {type === 'mentee' ? (
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="classYear" className="block text-sm font-medium text-gray-700 mb-1.5">
                            {f.classYear} {required}
                          </label>
                          <select id="classYear" name="classYear" required value={form.classYear} onChange={handleChange} className="form-input">
                            <option value="">{f.classYearPlaceholder}</option>
                            {CLASS_YEARS.map((value, i) => (
                              <option key={value} value={value}>{f.classYearOptions[i]}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ) : (
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="sector" className="block text-sm font-medium text-gray-700 mb-1.5">
                            {f.sector} {required}
                          </label>
                          <input id="sector" name="sector" type="text" required maxLength={120}
                            value={form.sector} onChange={handleChange} placeholder={f.sectorPlaceholder} className="form-input" />
                        </div>
                        <div>
                          <label htmlFor="linkedin" className="block text-sm font-medium text-gray-700 mb-1.5">
                            {f.linkedin} <span className="font-normal text-gray-400">{f.optional}</span>
                          </label>
                          <input id="linkedin" name="linkedin" type="text" maxLength={200} inputMode="url" autoComplete="url"
                            value={form.linkedin} onChange={handleChange} placeholder={f.linkedinPlaceholder}
                            aria-invalid={linkedinError} aria-describedby={linkedinError ? 'linkedin-error' : undefined}
                            className="form-input" style={linkedinError ? { borderColor: '#dc2626' } : undefined} />
                          {linkedinError && (
                            <p id="linkedin-error" className="text-red-600 text-xs mt-1.5">{f.linkedinInvalid}</p>
                          )}
                        </div>
                      </div>
                    )}

                    <div>
                      <label htmlFor="answer" className="block text-sm font-medium text-gray-700 mb-1.5">
                        {f.lastQuestion[type]} {required}
                      </label>
                      <textarea id="answer" name="answer" required rows={5} maxLength={2000}
                        value={form.answer} onChange={handleChange} placeholder={f.lastQuestionPlaceholder[type]}
                        className="form-input resize-y" />
                    </div>

                    {/* ── KVKK ── */}
                    <div className="mt-2">
                      <div className="flex items-center gap-2 font-semibold text-gray-900 mb-1">
                        <ShieldCheck size={18} style={{ color: '#0f2342' }} />
                        {f.kvkkTitle}
                      </div>
                      <p className="text-sm text-gray-500 mb-3">
                        {f.kvkkHint}{kvkkOpen && f.langNote ? ` ${f.langNote}` : ''}
                      </p>
                      <button
                        type="button"
                        onClick={() => setKvkkOpen((open) => !open)}
                        aria-expanded={kvkkOpen}
                        aria-controls="kvkk-metni"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f2342] underline underline-offset-4 hover:text-[#1d3557]"
                      >
                        {kvkkOpen ? f.kvkkHide : f.kvkkShow}
                        <ChevronDown size={16} className={`transition-transform ${kvkkOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {kvkkOpen && (
                      <div
                        id="kvkk-metni"
                        lang="tr"
                        tabIndex={0}
                        aria-label={f.kvkkTitle}
                        className="mt-3 max-h-80 overflow-y-auto rounded-xl border border-gray-200 bg-slate-50 p-5 text-sm text-gray-700 leading-relaxed space-y-3 focus:outline-none focus:ring-2 focus:ring-[#0f2342]/20"
                      >
                        <div className="text-center font-bold text-gray-900 space-y-0.5">
                          {kvkkAydinlatma.heading.map((line) => <div key={line}>{line}</div>)}
                        </div>
                        <p>{kvkkAydinlatma.intro}</p>
                        {kvkkAydinlatma.sections.map((s) => (
                          <div key={s.title} className="space-y-2">
                            {s.title && <h3 className="font-bold text-gray-900 pt-1">{s.title}</h3>}
                            {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                            {s.list && (
                              <ul className="list-disc pl-5 space-y-1">
                                {s.list.map((item) => (
                                  <li key={item.text}>
                                    {item.term && <strong>{item.term} </strong>}
                                    {item.text}
                                  </li>
                                ))}
                              </ul>
                            )}
                            {s.after?.map((p) => <p key={p}>{p}</p>)}
                          </div>
                        ))}
                        <div>
                          <p className="font-semibold">{kvkkAydinlatma.signature}</p>
                          {kvkkAydinlatma.contact.map((c) => (
                            <p key={c.term}><strong>{c.term}</strong> {c.text}</p>
                          ))}
                        </div>
                        <hr className="border-gray-200 !my-5" />
                        <h3 className="text-center font-bold text-gray-900">{kvkkAcikRiza.heading}</h3>
                        {kvkkAcikRiza.paragraphs.map((p) => <p key={p}>{p}</p>)}
                      </div>
                      )}
                    </div>

                    <label className="flex items-start gap-3 text-sm text-gray-700 cursor-pointer">
                      <input type="checkbox" name="consent" required checked={form.consent} onChange={handleChange}
                        className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#0f2342]" />
                      <span>{f.consent} {required}</span>
                    </label>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-600 text-sm" role="alert">
                        <AlertCircle size={16} />
                        {f.error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'sending' ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          {f.sending}
                        </>
                      ) : (
                        <>
                          <Send size={17} />
                          {f.submit}
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
