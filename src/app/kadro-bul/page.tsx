export const dynamic = 'force-static';

import type { Metadata } from 'next';
import SiteFooter from '../components/SiteFooter';
import DifficultySelector from '../components/DifficultySelector';
import GameGuide from '../components/GameGuide';
import { pastQuestions, trDate } from '@/lib/pastQuestions';
import kolayQuestions from '@/data/questions-kadro-bul-kolay.json';
import zorQuestions from '@/data/questions-kadro-bul-zor.json';

const description =
  "Gerçek maçların ilk 11'ini forma numaralarından ve dizilişten bul. Kolay veya Zor seviyeyi seç; her gün yeni maç, ücretsiz ve kayıtsız.";

export const metadata: Metadata = {
  title: 'Kadro Bul',
  description,
  alternates: { canonical: 'https://futboltrivia.com.tr/kadro-bul' },
  openGraph: {
    title: 'Kadro Bul | FutbolTrivia',
    description,
    url: 'https://futboltrivia.com.tr/kadro-bul',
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
    href: `/kadro-bul/${slug}`,
    meta: `${trDate(q.activeDate)} · ${q.league} ${q.season}`,
    text: `${q.homeTeam} ${q.homeScore}-${q.awayScore} ${q.awayTeam}: ${q.targetTeam} kadrosunu bul`,
  })),
);

export default function KadroBulPage() {
  return (
    <>
      <DifficultySelector gameSlug="kadro-bul" gameTitle="Kadro Bul" />
      <GameGuide
        currentSlug="kadro-bul"
        title="Kadro Bul"
        intro={[
    "Kadro Bul, gerçekten oynanmış bir maçın ilk 11'ini sahadaki dizilişe ve forma numaralarına bakarak tamamladığın oyundur. Maçın sonucu, tarihi ve turnuvası sana verilir."
  ]}
        steps={[
    "Kolay veya Zor seviyeyi seç ve sahada bir formaya dokun.",
    "Oyuncunun adını harf harf tahmin et; renkler Wordle mantığıyla yol gösterir.",
    "Türk oyuncular isimleriyle, yabancı oyuncular soy isimleriyle sorulur.",
    "Her oyuncu için 6 tahmin hakkın vardır."
  ]}
        levels={{ kolay: "Daha kolay hatırlanacağı düşünülen kadrolar.", zor: "Hafızayı daha çok zorlayan, ayrıntı isteyen kadro." }}
        examples={examples}
      />
      <SiteFooter />
    </>
  );
}
