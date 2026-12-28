export const dynamic = 'force-static';
export const dynamicParams = false;

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteFooter from '../../components/SiteFooter';
import { ARCHIVE, archiveMatch, rivalQuestion } from '@/lib/archive';

type Props = { params: Promise<{ slug: string }> };
const BASE = 'https://futboltrivia.com.tr';

export function generateStaticParams() {
  return ARCHIVE.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = ARCHIVE.find((e) => e.slug === slug);
  if (!entry) return {};
  const url = `${BASE}/arsiv/${slug}`;
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: url },
    openGraph: { title: entry.title, description: entry.description, url, siteName: 'FutbolTrivia', locale: 'tr_TR', type: 'article' },
  };
}

export default async function ArsivDetayPage({ params }: Props) {
  const { slug } = await params;
  const entry = ARCHIVE.find((e) => e.slug === slug);
  if (!entry) notFound();
  const m = archiveMatch(entry);
  const rival = rivalQuestion(entry);

  const related = ARCHIVE.filter((e) => e.slug !== slug)
    .sort((a, b) => Number(archiveMatch(b).targetTeam === m.targetTeam) - Number(archiveMatch(a).targetTeam === m.targetTeam))
    .slice(0, 3);

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Maç Arşivi', item: `${BASE}/arsiv` },
      { '@type': 'ListItem', position: 3, name: entry.title, item: `${BASE}/arsiv/${slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <main className="min-h-screen max-w-2xl mx-auto px-6 py-10 text-slate-300">
        <Link href="/arsiv" className="text-slate-500 text-xs font-bold hover:text-white">← Maç Arşivi</Link>

        <article>
          <p className="text-slate-500 text-xs mt-8 mb-2">{m.matchDate} · {m.league} {m.season}</p>
          <h1 className="text-3xl font-light text-white tracking-tight mb-4">{entry.title}</h1>
          <p className="text-white font-bold text-lg mb-6">{m.homeTeam} {m.homeScore}-{m.awayScore} {m.awayTeam}</p>

          <div className="space-y-4 text-sm leading-relaxed text-slate-400">
            {entry.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>

          <section className="mt-10">
            <h2 className="text-white font-bold mb-3">Maç künyesi</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              <dt className="text-slate-500">Tarih</dt><dd>{m.matchDate}</dd>
              <dt className="text-slate-500">Turnuva</dt><dd>{m.league}, {m.season}</dd>
              <dt className="text-slate-500">Ev sahibi</dt><dd>{m.homeTeam}</dd>
              <dt className="text-slate-500">Deplasman</dt><dd>{m.awayTeam}</dd>
              <dt className="text-slate-500">Skor</dt><dd>{m.homeScore}-{m.awayScore}</dd>
            </dl>
          </section>

          <section className="mt-8 p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <h2 className="text-white font-bold mb-2">{m.targetTeam} ilk 11&apos;ini bilebilir misin?</h2>
            <p className="text-slate-400 text-sm mb-4">
              Diziliş: {m.formation.slice(1).join('-')}. Cevapları açmadan önce forma numaralarından tahmin et.
            </p>
            <Link href={`/kadro-bul/${entry.level}?soru=${entry.questionId}`} className="inline-block bg-red-600 hover:bg-red-500 text-white font-bold text-sm px-5 py-3 rounded-xl">
              Bu soruyu oyna
            </Link>
            {rival && (
              <p className="mt-4 text-sm">
                <Link href={`/kadro-bul/${rival.level}?soru=${rival.id}`} className="text-slate-300 underline hover:text-white">
                  Aynı maçın {rival.team} kadrosunu da bul
                </Link>
              </p>
            )}
            <details className="mt-5">
              <summary className="cursor-pointer text-slate-300 text-sm font-semibold">Cevapları göster</summary>
              <ul className="mt-3 grid grid-cols-2 gap-1.5 text-sm">
                {m.players.map((p) => (
                  <li key={p.number} className="text-slate-300">
                    <span className="inline-block w-7 text-slate-500 tabular-nums">{p.number}</span>{p.answer}
                  </li>
                ))}
              </ul>
            </details>
          </section>

          <section className="mt-8 text-xs text-slate-600">
            <h2 className="font-bold mb-2">Kaynaklar</h2>
            <ul className="space-y-1">
              {entry.sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-400">{s.label}</a></li>
              ))}
            </ul>
          </section>
        </article>

        <nav aria-label="Benzer maçlar" className="mt-10 pt-8 border-t border-slate-900">
          <h2 className="text-white font-bold text-base mb-3">Diğer unutulmaz maçlar</h2>
          <ul className="space-y-2 text-sm">
            {related.map((e) => (
              <li key={e.slug}><Link href={`/arsiv/${e.slug}`} className="text-slate-400 hover:text-white">{e.title}</Link></li>
            ))}
          </ul>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
