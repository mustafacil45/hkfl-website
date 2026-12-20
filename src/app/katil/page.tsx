import type { Metadata } from 'next';
import KatilClient from './KatilClient';

export const metadata: Metadata = {
  title: 'Katıl',
  description: 'Halil Kale Fen Lisesi Mezunlar Derneği (HKMED) üyeliği ve Kariyer Mentörlüğü Programı mentör/menti başvurusu.',
  alternates: {
    canonical: '/katil',
    languages: { tr: '/katil', en: '/en/join' },
  },
};

export default function KatilPage() {
  return <KatilClient />;
}
