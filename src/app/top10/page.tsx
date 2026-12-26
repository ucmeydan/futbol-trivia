export const dynamic = 'force-static';

import type { Metadata } from 'next';
import SiteFooter from '../components/SiteFooter';
import DifficultySelector from '../components/DifficultySelector';
import GameGuide from '../components/GameGuide';
import { pastQuestions, trDate } from '@/lib/pastQuestions';
import kolayQuestions from '@/data/questions-top10-kolay.json';
import zorQuestions from '@/data/questions-top10-zor.json';

export const metadata: Metadata = {
  title: 'Top 10',
  description:
    'Süper Lig ve Türk futboluna ait istatistik listelerini tamamla. Belirli bir kategorideki 10 ismi bul, 3 yanlış hakkın var. Her gün yeni soru.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://futboltrivia.com.tr/top10' },
  openGraph: {
    title: 'Top 10 | FutbolTrivia',
    description:
      'Süper Lig istatistik listelerini tamamla. Her gün yeni soru, 3 yanlış hakkın var.',
    url: 'https://futboltrivia.com.tr/top10',
    siteName: 'FutbolTrivia',
    locale: 'tr_TR',
    type: 'website',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Top 10',
  url: 'https://futboltrivia.com.tr/top10',
  description:
    'Süper Lig ve Türk futboluna ait istatistik listelerini tamamlayan günlük bilgi yarışması oyunu.',
  inLanguage: 'tr',
  isPartOf: {
    '@type': 'WebSite',
    name: 'FutbolTrivia',
    url: 'https://futboltrivia.com.tr',
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://futboltrivia.com.tr' },
      { '@type': 'ListItem', position: 2, name: 'Top 10', item: 'https://futboltrivia.com.tr/top10' },
    ],
  },
};

const examples = [
  { level: 'Kolay', slug: 'kolay', list: kolayQuestions },
  { level: 'Zor', slug: 'zor', list: zorQuestions },
].flatMap(({ level, slug, list }) =>
  pastQuestions(list, 3).map((q) => ({
    key: `${slug}-${q.id}`,
    level,
    href: `/top10/${slug}`,
    meta: trDate(q.activeDate),
    text: q.title,
  })),
);

export default function Top10Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <DifficultySelector gameSlug="top10" gameTitle="Top 10" />
      <GameGuide
        currentSlug="top10"
        title="Top 10"
        intro={[
    "Top 10, bir istatistik ya da sıralama sorusunun cevabındaki 10 maddeyi bulmaya çalıştığın günlük oyundur. Soruya göre cevaplar futbolcu, takım, teknik direktör, ülke veya şehir olabilir."
  ]}
        steps={[
    "Kolay veya Zor seviyeyi seç, ardından ipucu açık ya da kapalı oynayacağına karar ver.",
    "Tahminini yazıp öneri listesinden seç; doğruysa sıradaki yerine yerleşir.",
    "Üç yanlış tahminde oyun biter.",
    "Süre sınırı yoktur."
  ]}
        levels={{ kolay: "Güncel sezonu ve yakın geçmişi takip edenlerin çözebileceği sorular.", zor: "Daha eski dönemlere ve daha ayrıntılı istatistiklere inen sorular." }}
        examples={examples}
      />
      <SiteFooter />
    </>
  );
}