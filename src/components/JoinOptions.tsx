'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { UserPlus, Compass, Sprout, ArrowRight } from 'lucide-react';
import { useLang } from '@/i18n/useLang';

export type AppType = 'mentor' | 'mentee';

/** Formun adres çapası: /katil#mentor, /katil#menti */
export const appTypeHash: Record<AppType, string> = { mentor: 'mentor', mentee: 'menti' };

interface Props {
  /** Verilirse Mentör/Menti kartları bu sayfada formu açar; verilmezse Katıl sayfasındaki forma gider. */
  onSelect?: (type: AppType) => void;
  selected?: AppType | null;
  /** Kart başlığının seviyesi: sayfada üstünde bir h2 varsa 'h3'. */
  headingAs?: 'h2' | 'h3';
  /** Kartlar kaydırınca mı (ana sayfa) yoksa sayfa açılınca mı (Katıl) belirsin. */
  revealOnScroll?: boolean;
}

/** Üye Ol / Mentör Ol / Menti Ol kartları: Katıl sayfası ve ana sayfadaki "Bize Katıl" bölümü. */
export default function JoinOptions({ onSelect, selected = null, headingAs = 'h2', revealOnScroll = false }: Props) {
  const { t, href } = useLang();
  const o = t.join.options;
  const Heading = headingAs;

  const cards = [
    { key: 'membership', icon: UserPlus, ...o.membership },
    { key: 'mentor', icon: Compass, ...o.mentor },
    { key: 'mentee', icon: Sprout, ...o.mentee },
  ] as const;

  return (
    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {cards.map((card, i) => {
        const isSelected = card.key === selected;
        const body = (
          <>
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
              style={{ background: isSelected ? 'rgba(255,255,255,0.15)' : 'rgba(15,35,66,0.08)' }}
            >
              <card.icon size={26} style={{ color: isSelected ? '#fff' : '#0f2342' }} />
            </div>
            <Heading className={`font-display text-2xl font-bold mb-3 ${isSelected ? 'text-white' : 'text-gray-900'}`}>
              {card.title}
            </Heading>
            <p className={`leading-relaxed mb-6 flex-grow ${isSelected ? 'text-white/80' : 'text-gray-600'}`}>
              {card.text}
            </p>
            <span className={`inline-flex items-center gap-2 font-semibold ${isSelected ? 'text-white' : 'text-[#0f2342]'}`}>
              {card.button}
              <ArrowRight size={18} />
            </span>
          </>
        );
        const cls = `h-full w-full flex flex-col items-start text-left p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
          isSelected ? 'bg-[#0f2342] border-[#0f2342] shadow-xl' : 'bg-white border-gray-100 shadow-sm'
        }`;

        let link;
        if (card.key === 'membership') {
          link = <Link href={href('membership')} className={cls}>{body}</Link>;
        } else if (onSelect) {
          link = (
            <button type="button" onClick={() => onSelect(card.key)} aria-pressed={isSelected} aria-controls="basvuru-formu" className={cls}>
              {body}
            </button>
          );
        } else {
          // Tam sayfa yüklemesi: Katıl sayfası açılırken adres çapası kesin okunur ve ilgili form açılır.
          link = <a href={`${href('join')}#${appTypeHash[card.key]}`} className={cls}>{body}</a>;
        }

        const animation = { opacity: 1, y: 0 };
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 30 }}
            {...(revealOnScroll ? { whileInView: animation, viewport: { once: true } } : { animate: animation })}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
          >
            {link}
          </motion.div>
        );
      })}
    </div>
  );
}
