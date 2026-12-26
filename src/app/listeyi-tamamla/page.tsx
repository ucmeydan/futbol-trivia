export const dynamic = 'force-static';

import type { Metadata } from 'next';
import SiteFooter from '../components/SiteFooter';
import DifficultySelector from '../components/DifficultySelector';
import GameGuide from '../components/GameGuide';
import { pastQuestions, trDate } from '@/lib/pastQuestions';
import kolayQuestions from '@/data/questions-listeyi-tamamla-kolay.json';
import zorQuestions from '@/data/questions-listeyi-tamamla-zor.json';

export const metadata: Metadata = {
  title: 'Listeyi Tamamla',
  description:
    '90 saniyede kaç doğru cevap bulabilirsin? Kolay veya Zor seviyeyi seç. Süper Lig ve Türk futboluna ait günlük listeleri tamamla.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://futboltrivia.com.tr/listeyi-tamamla' },
  openGraph: {
    title: 'Listeyi Tamamla | FutbolTrivia',
    description: '90 saniyede kaç doğru cevap bulabilirsin? Her gün yeni liste, Kolay veya Zor seviye.',
    url: 'https://futboltrivia.com.tr/listeyi-tamamla',
    siteName: 'FutbolTrivia',
    locale: 'tr_TR',
    type: 'website',
  },
};

const examples = [
  { level: 'Kolay', slug: 'kolay', list: kolayQuestions },
  { level: 'Zor', slug: 'zor', list: zorQuestions },
].flatMap(({ level, slug, list }) =>
  pastQuestions(list, 3).map((q) => ({
    key: `${slug}-${q.id}`,
    level,
    href: `/listeyi-tamamla/${slug}`,
    meta: trDate(q.activeDate),
    text: q.title,
  })),
);

export default function ListeyiTamamlaPage() {
  return (
    <>
      <DifficultySelector gameSlug="listeyi-tamamla" gameTitle="Listeyi Tamamla" />
      <GameGuide
        currentSlug="listeyi-tamamla"
        title="Listeyi Tamamla"
        intro={[
    "Listeyi Tamamla, zamana karşı oynanan günlük liste oyunudur. Sorudaki koşulu sağlayan isimleri süre bitmeden ne kadar çok yazabilirsen skorun o kadar yükselir."
  ]}
        steps={[
    "Kolay veya Zor seviyeyi seç.",
    "Yazmaya başladığın anda 90 saniyelik süre işler.",
    "Her doğru cevap süreye 5 saniye ekler.",
    "Süre dolduğunda ya da listeyi tamamladığında sonucunu paylaşabilirsin."
  ]}
        levels={{ kolay: "Güncel Süper Lig bilgisiyle büyük bölümü doldurulabilen listeler.", zor: "Futbol tarihine ve ayrıntılara daha fazla hâkimiyet isteyen listeler." }}
        examples={examples}
      />
      <SiteFooter />
    </>
  );
}
