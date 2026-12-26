export const dynamic = 'force-static';
export const dynamicParams = false;

import type { Metadata } from 'next';
import Link from 'next/link';
import SiteFooter from '../../components/SiteFooter';
import KadroBulClient from '../KadroBulClient';

const LEVELS = {
  kolay: {
    name: 'Kolay',
    description: "Kadro Bul kolay seviye: hafızalarda yer etmiş maçların ilk 11'ini forma numaralarından bul.",
    paragraphs: [
      "Kolay seviyede maçın skoru, tarihi ve turnuvası verilir; senden seçilen takımın ilk 11'ini tamamlaman istenir. Sahadaki her forma bir oyuncuyu temsil eder ve diziliş, o maçtaki mevkiler hakkında ipucu verir.",
      "Önce en iyi hatırladığın mevkilerden başlamak işini kolaylaştırır: kaleci ve golcüler çoğu zaman akılda en çok kalan isimlerdir. Çözdüğün isimler o dönemin kadrosunu hatırlamana yardımcı olur.",
    ],
  },
  zor: {
    name: 'Zor',
    description: "Kadro Bul zor seviye: ayrıntı isteyen maçlarda 11 futbolcuyu forma numaralarından bul.",
    paragraphs: [
      "Zor seviyede kadrolar daha az hatırlanan isimler içerir; rakip takımlar ve eski turnuva maçları da karşına çıkabilir. Kurallar aynıdır: her oyuncu için 6 tahmin hakkın vardır.",
      "Forma numarası ile dizilişteki yeri birlikte düşünmek burada daha da önemlidir. Bir oyuncuda takılırsan diğerlerine geç; bulduğun her isim dönemi hatırlamanı kolaylaştırır.",
    ],
  },
} as const;

type Difficulty = keyof typeof LEVELS;
type Props = { params: Promise<{ difficulty: string }> };

export function generateStaticParams() {
  return [{ difficulty: 'kolay' }, { difficulty: 'zor' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { difficulty } = await params;
  const diff: Difficulty = difficulty === 'zor' ? 'zor' : 'kolay';
  return {
    title: `Kadro Bul — ${LEVELS[diff].name}`,
    description: LEVELS[diff].description,
    alternates: { canonical: `https://futboltrivia.com.tr/kadro-bul/${diff}` },
  };
}

export default async function KadroBulDifficultyPage({ params }: Props) {
  const { difficulty } = await params;
  const diff: Difficulty = difficulty === 'zor' ? 'zor' : 'kolay';
  const level = LEVELS[diff];
  const other: Difficulty = diff === 'kolay' ? 'zor' : 'kolay';

  return (
    <>
      <KadroBulClient difficulty={diff} />

      <section className="max-w-2xl mx-auto px-6 py-12 text-slate-400 text-sm leading-relaxed space-y-4 border-t border-slate-900 mt-8">
        <h2 className="text-slate-500 text-xs font-bold tracking-wide mb-6">Kadro Bul {level.name} — Nasıl Oynanır?</h2>
        {level.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <p>Bir formaya dokunup ismi harf harf tahmin edersin; renkler Wordle mantığıyla yol gösterir. Türk oyuncular isimleriyle, yabancılar soy isimleriyle sorulur.</p>
        <p>
          <Link href={`/kadro-bul/${other}`} className="text-red-500 hover:underline">{LEVELS[other].name} seviyeyi dene</Link>
          {' · '}
          <Link href="/kariyer-yolu" className="text-red-500 hover:underline">Kariyer Yolu oyna</Link>
        </p>
      </section>
      <SiteFooter />
    </>
  );
}
