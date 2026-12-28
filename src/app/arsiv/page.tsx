export const dynamic = 'force-static';

import type { Metadata } from 'next';
import Link from 'next/link';
import SiteFooter from '../components/SiteFooter';
import { ARCHIVE, archiveCategory, archiveMatch, type ArchiveCategory } from '@/lib/archive';

const description = 'Türk futbolunun unutulmaz maçları: maçın hikâyesini oku, ilk 11 bulmacasını çöz.';

export const metadata: Metadata = {
  title: 'Maç Arşivi',
  description,
  alternates: { canonical: 'https://futboltrivia.com.tr/arsiv' },
};

// GG.AA.YYYY → YYYYAAGG, yeni maç üstte
const dateKey = (entry: (typeof ARCHIVE)[number]) => archiveMatch(entry).matchDate.split('.').reverse().join('');

const SECTIONS: { id: ArchiveCategory; title: string; intro: string }[] = [
  {
    id: 'avrupa',
    title: 'Avrupa kupaları',
    intro: "Türk kulüplerinin Şampiyonlar Ligi, UEFA Kupası, Avrupa Ligi ve Süper Kupa geceleri: 2000'deki kupalardan devlere karşı alınan galibiyetlere.",
  },
  {
    id: 'milli',
    title: 'Millî takım',
    intro: "A Millî Takım'ın Dünya Kupası, Avrupa Şampiyonası ve eleme maçları. Kimi büyük bir geri dönüş, kimi zorlu bir rakibe karşı kaybedilen akşam.",
  },
  {
    id: 'yerli',
    title: 'Lig ve yerli kupalar',
    intro: 'Şampiyonluğu belirleyen lig maçı ile Türkiye Kupası ve Süper Kupa karşılaşmaları.',
  },
];

export default function ArsivPage() {
  return (
    <>
      <main className="min-h-screen max-w-2xl mx-auto px-6 py-10 text-slate-300">
        <Link href="/" className="text-slate-500 text-xs font-bold hover:text-white">← Ana Sayfa</Link>
        <h1 className="text-4xl font-light text-white tracking-tight mt-8 mb-3">Maç Arşivi</h1>
        <p className="text-slate-400 text-sm mb-6">{description}</p>
        <p className="text-slate-400 text-sm leading-relaxed mb-8">
          Her sayfada maçın nasıl geçtiği, skoru ve kaynakları yer alıyor. Ardından sıra sende: o gün sahaya çıkan
          11 futbolcuyu forma numaralarından hatırlamaya çalış, takıldığında cevapları açıp kontrol et.
        </p>
        <nav aria-label="Kategoriler" className="flex flex-wrap gap-2 mb-10">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="px-4 py-2 rounded-full border border-slate-800 text-xs font-bold text-slate-300 hover:text-white hover:border-slate-600">
              {s.title}
            </a>
          ))}
        </nav>
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="mb-12 scroll-mt-6">
            <h2 className="text-2xl font-light text-white mb-2">{section.title}</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">{section.intro}</p>
            <ul className="space-y-4">
              {ARCHIVE.filter((entry) => archiveCategory(entry) === section.id)
                .sort((x, y) => dateKey(y).localeCompare(dateKey(x)))
                .map((entry) => {
                  const m = archiveMatch(entry);
                  return (
                    <li key={entry.slug}>
                      <Link href={`/arsiv/${entry.slug}`} className="block p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-red-500/50 transition-colors">
                        <p className="text-slate-500 text-xs mb-1">{m.matchDate} · {m.league}</p>
                        <h3 className="text-white font-bold">{entry.title}</h3>
                        <p className="text-slate-300 text-sm font-semibold mt-1">{m.homeTeam} {m.homeScore}-{m.awayScore} {m.awayTeam}</p>
                        <p className="text-slate-400 text-sm mt-1">{entry.description}</p>
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
