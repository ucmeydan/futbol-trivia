export const dynamic = 'force-static';

import type { Metadata } from 'next';
import Link from 'next/link';
import SiteFooter from '../components/SiteFooter';
import { ARCHIVE, archiveMatch } from '@/lib/archive';

const description = 'Türk futbolunun unutulmaz maçları: maçın hikâyesini oku, ilk 11 bulmacasını çöz.';

export const metadata: Metadata = {
  title: 'Maç Arşivi',
  description,
  alternates: { canonical: 'https://futboltrivia.com.tr/arsiv' },
};

// GG.AA.YYYY → YYYYAAGG, yeni maç üstte
const dateKey = (entry: (typeof ARCHIVE)[number]) => archiveMatch(entry).matchDate.split('.').reverse().join('');

export default function ArsivPage() {
  return (
    <>
      <main className="min-h-screen max-w-2xl mx-auto px-6 py-10 text-slate-300">
        <Link href="/" className="text-slate-500 text-xs font-bold hover:text-white">← Ana Sayfa</Link>
        <h1 className="text-4xl font-light text-white tracking-tight mt-8 mb-3">Maç Arşivi</h1>
        <p className="text-slate-400 text-sm mb-10">{description}</p>
        <ul className="space-y-4">
          {[...ARCHIVE].sort((x, y) => dateKey(y).localeCompare(dateKey(x))).map((entry) => {
            const m = archiveMatch(entry);
            return (
              <li key={entry.slug}>
                <Link href={`/arsiv/${entry.slug}`} className="block p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-red-500/50 transition-colors">
                  <p className="text-slate-500 text-xs mb-1">{m.matchDate} · {m.league}</p>
                  <h2 className="text-white font-bold">{entry.title}</h2>
                  <p className="text-slate-400 text-sm mt-1">{entry.description}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
