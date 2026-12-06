'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, Globe, Target, Eye, Landmark, Building2 } from 'lucide-react';
import type { Dict } from '@/i18n';
import { useLang } from '@/i18n/useLang';

type RoleKey = keyof Dict['about']['board']['roles'];

// 28.11.2026 1. Olağan Genel Kurul'da seçilen yönetim kurulu, görev sırasıyla.
// LinkedIn adreslerindeki Türkçe karakterler yüzde kodlu (ı → %C4%B1, ç → %C3%A7).
const boardMembers: { name: string; role: RoleKey; linkedin: string }[] = [
  { name: 'M. Haktan Badalı', role: 'president', linkedin: 'https://www.linkedin.com/in/haktan-badal%C4%B1-04ab16256' },
  { name: 'Arif Burhan Kahya', role: 'vicePresident', linkedin: 'https://www.linkedin.com/in/arif-burhan-kahya-ba4971265' },
  { name: 'Oğuzhan Yazar', role: 'vicePresident', linkedin: 'https://www.linkedin.com/in/oguzhanyazar' },
  { name: 'Mustafa Sayar', role: 'secretary', linkedin: 'https://www.linkedin.com/in/mustafa-sayar-977778337' },
  { name: 'Mustafa Çil', role: 'boardMember', linkedin: 'https://www.linkedin.com/in/mustafa-%C3%A7il-9bb959307' },
];

// Sıra, sözlükteki `about.photos` listesiyle birebir eşleşir.
const campusPhotoSrcs = [
  '/images/okul-ana-bina.jpeg',
  '/images/okul-cephe.jpeg',
  '/images/okul-giris.jpeg',
  '/images/erkek-pansiyonu.jpeg',
  '/images/hali-saha.jpeg',
  '/images/okul-bahcesi.jpeg',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function HakkimizdaClient() {
  const { t } = useLang();
  const a = t.about;

  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative pt-36 sm:pt-44 lg:pt-60 pb-20 sm:pb-28 lg:pb-32 overflow-hidden flex items-center min-h-[560px] lg:min-h-[650px] bg-slate-950">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-bg.png"
            alt={t.brand.school}
            className="w-full h-full object-cover opacity-25"
          />
          {/* Overlay */}
          <div className="absolute inset-0" style={{ background: 'rgba(15, 23, 42, 0.85)' }} />
        </div>

        <div className="container-custom relative z-10 text-white w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="text-left"
            >
              <div className="text-slate-300 font-bold text-xs uppercase tracking-wider mb-3">
                {a.hero.label}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-white">{a.hero.title[0]}</span>
                <br />
                <span className="text-white">{a.hero.title[1]}</span>
              </h1>
            </motion.div>

            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="bg-black/45 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-10 md:p-12 shadow-2xl relative overflow-hidden flex flex-col justify-center items-center text-center min-h-[320px] lg:min-h-[350px] w-full max-w-lg">
                <div className="text-slate-300 font-semibold text-xs uppercase tracking-wider mb-2">
                  {a.hero.cardLabel}
                </div>
                <h3 className="text-white font-display text-xl sm:text-2xl font-bold mb-4">{a.hero.cardTitle}</h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                  {a.hero.cardText}
                </p>
                <div className="flex items-center justify-center gap-6 text-slate-300 text-sm font-semibold min-w-0">
                  <span className="flex items-center gap-1.5"><Users size={16} className="text-white" /> {a.hero.statAlumni}</span>
                  <span className="flex items-center gap-1.5"><Globe size={16} className="text-white" /> {a.hero.statCountries}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Misyon & Vizyon ── */}
      <section className="pt-36 pb-16">
        <div className="container-custom max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {[
              { icon: Target, ...a.mission },
              { icon: Eye, ...a.vision },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="rounded-3xl p-8 md:p-10 flex flex-col justify-center items-start bg-slate-50 border border-slate-100 shadow-sm min-h-[260px] relative overflow-hidden group hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#0f2342]/10 flex items-center justify-center mb-5 flex-shrink-0 text-[#0f2342]">
                  <card.icon size={22} />
                </div>
                <h3 className="font-display text-2xl font-bold text-gray-950 mb-3 text-left">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed text-left">
                  {card.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ── Tarihçe ── */}
      <section className="py-24 border-t border-b border-gray-100">
        <div className="container-custom max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Sol Taraf: Tarihçe */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#0f2342]/10 text-[#0f2342] text-xs font-bold tracking-wide uppercase mb-4">
                  <Landmark size={14} /> {a.history.label}
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight">
                  {a.history.titlePre}<span className="text-accent">{a.history.titleHighlight}</span>
                </h2>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  {a.history.text}
                </p>
              </motion.div>
            </div>

            {/* Sağ Taraf: Kampüs Bilgileri */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-6"
              >
                <h3 className="font-display text-xl font-bold text-gray-900 flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-[#0f2342]/10 text-[#0f2342] flex items-center justify-center flex-shrink-0">
                    <Building2 size={18} />
                  </span>
                  {a.campus.title}
                </h3>
                <div className="space-y-4 text-gray-600 text-sm md:text-base leading-relaxed">
                  <p>{a.campus.p1}</p>
                  <p>{a.campus.p2}</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Kampüs Fotoğrafları */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {campusPhotoSrcs.map((src, i) => {
              const photo = a.photos[i];
              return (
                <motion.figure
                  key={src}
                  variants={itemVariants}
                  className="group relative overflow-hidden rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="relative aspect-[4/3] bg-slate-100">
                    <Image
                      src={src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </motion.figure>
              );
            })}
          </motion.div>
        </div>
      </section>


      {/* ── Kurucular ── */}
      <section className="section-padding" style={{ background: '#0f1117' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl font-bold text-white">
              {a.board.title}
            </h2>
            <p className="text-gray-400 mt-3 max-w-xl mx-auto">
              {a.board.text}
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
          >
            {boardMembers.map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                className="rounded-xl p-5 text-left flex flex-col transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-black/10"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderLeft: '4px solid #ffffff',
                }}
              >
                <h3 className="font-semibold text-white mb-1.5 leading-snug text-base sm:text-lg">{member.name}</h3>
                <p className="text-gray-400 text-sm leading-snug mb-4">{a.board.roles[member.role]}</p>
                {/* mt-auto: gorevler farkli uzunlukta, baglantilar yine de ayni hizada dursun */}
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} – ${a.board.linkedin}`}
                  className="inline-flex items-center gap-1.5 self-start mt-auto text-xs font-bold tracking-wider px-2.5 py-1 rounded-md text-white transition-colors hover:bg-white/20"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  {a.board.linkedin}
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
