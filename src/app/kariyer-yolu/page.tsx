export const dynamic = 'force-static';

import type { Metadata } from 'next';
import SiteFooter from '../components/SiteFooter';
import DifficultySelector from '../components/DifficultySelector';
import GameGuide from '../components/GameGuide';
import { pastQuestions, trDate } from '@/lib/pastQuestions';
import kolayQuestions from '@/data/questions-kariyer-yolu-kolay.json';
import zorQuestions from '@/data/questions-kariyer-yolu-zor.json';

export const metadata: Metadata = {
  title: 'Kariyer Yolu',
  description:
    'Yolu Türkiye\'den geçmiş futbolcuları sezon sezon kariyer geçmişlerinden bul. Her tahminde yeni bir takım açılır. Her gün yeni soru, ücretsiz ve kayıtsız.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://futboltrivia.com.tr/kariyer-yolu' },
  openGraph: {
    title: 'Kariyer Yolu | FutbolTrivia',
    description:
      'Sezon sezon açılan kariyer tablosundan futbolcuyu bul. Her gün yeni soru.',
    url: 'https://futboltrivia.com.tr/kariyer-yolu',
    siteName: 'FutbolTrivia',
    locale: 'tr_TR',
    type: 'website',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Kariyer Yolu',
  url: 'https://futboltrivia.com.tr/kariyer-yolu',
  description:
    'Yolu Türkiye\'den geçmiş futbolcuları sezon sezon açılan kariyer tablosundan bulan günlük bilgi yarışması oyunu.',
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
      { '@type': 'ListItem', position: 2, name: 'Kariyer Yolu', item: 'https://futboltrivia.com.tr/kariyer-yolu' },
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
    href: `/kariyer-yolu/${slug}`,
    meta: `${trDate(q.activeDate)} · ${q.career.length} kulüp dönemi`,
    text: `İlk ipucu: ${q.career[0].season} ${q.career[0].team}`,
  })),
);

export default function KariyerYoluPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <DifficultySelector gameSlug="kariyer-yolu" gameTitle="Kariyer Yolu" />
      <GameGuide
        currentSlug="kariyer-yolu"
        title="Kariyer Yolu"
        intro={[
    "Kariyer Yolu, Türkiye'de de forma giymiş bir futbolcuyu oynadığı takımlardan tahmin ettiğin günlük oyundur. Tabloda her satır bir kulüp dönemini, o dönemdeki maç ve gol sayısıyla gösterir."
  ]}
        steps={[
    "Kolay veya Zor seviyeyi seç; ilk kulüp dönemi açık olarak başlar.",
    "Futbolcunun adını yazmaya başla ve öneri listesinden tahminini seç.",
    "Yanlış tahminde ya da Pas Geç dediğinde bir sonraki dönem açılır.",
    "Ne kadar az satırla bulursan sonucun o kadar iyi olur."
  ]}
        levels={{ kolay: "Türkiye'de uzun süre oynamış, takip edenlerin çoğunun tanıdığı isimler.", zor: "Daha kısa süre oynamış ya da kariyeri farklı ülkelere yayılmış, daha az hatırlanan isimler." }}
        examples={examples}
      />
      <SiteFooter />
    </>
  );
}