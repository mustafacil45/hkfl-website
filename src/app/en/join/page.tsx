import type { Metadata } from 'next';
import KatilClient from '@/app/katil/KatilClient';

export const metadata: Metadata = {
  title: 'Join',
  description: 'Become a member of the Halil Kale Science High School Alumni Association (HKMED) or apply to the Career Mentorship Programme as a mentor or mentee.',
  openGraph: { locale: 'en_US', alternateLocale: ['tr_TR'] },
  alternates: {
    canonical: '/en/join',
    languages: { tr: '/katil', en: '/en/join' },
  },
};

export default function JoinPage() {
  return <KatilClient />;
}
