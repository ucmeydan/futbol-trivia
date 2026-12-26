import Link from 'next/link';

export interface GuideExample {
  key: string;
  level: string;
  href: string;
  meta: string;
  text: string;
}

interface Props {
  title: string;
  intro: string[];
  steps: string[];
  levels: { kolay: string; zor: string };
  examples: GuideExample[];
  currentSlug: string;
}

const GAMES = [
  { slug: 'listeyi-tamamla', title: 'Listeyi Tamamla' },
  { slug: 'top10', title: 'Top 10' },
  { slug: 'kariyer-yolu', title: 'Kariyer Yolu' },
  { slug: 'kadro-bul', title: 'Kadro Bul' },
];

export default function GameGuide({ title, intro, steps, levels, examples, currentSlug }: Props) {
  return (
    <section className="max-w-2xl mx-auto px-6 py-12 text-slate-400 text-sm leading-relaxed space-y-8 bg-slate-950">
      <div className="space-y-3">
        <h2 className="text-white font-bold text-base">{title} nedir?</h2>
        {intro.map((p) => <p key={p}>{p}</p>)}
      </div>

      <div className="space-y-3">
        <h2 className="text-white font-bold text-base">Nasıl oynanır?</h2>
        <ol className="list-decimal pl-5 space-y-1.5">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </div>

      <div className="space-y-3">
        <h2 className="text-white font-bold text-base">Kolay ve zor farkı</h2>
        <p><Link href={`/${currentSlug}/kolay`} className="text-green-400 font-semibold hover:underline">Kolay:</Link> {levels.kolay}</p>
        <p><Link href={`/${currentSlug}/zor`} className="text-red-400 font-semibold hover:underline">Zor:</Link> {levels.zor}</p>
      </div>

      {examples.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-white font-bold text-base">Son günlerin soruları</h2>
          <ul className="space-y-3">
            {examples.map((e) => (
              <li key={e.key} className="border-l border-slate-800 pl-4">
                <p className="text-slate-600 text-xs">{e.level} · {e.meta}</p>
                <Link href={e.href} className="text-slate-300 hover:text-white">{e.text}</Link>
              </li>
            ))}
          </ul>
          <p className="text-slate-600 text-xs">Geçmiş sorulara oyun ekranındaki ‹ › oklarıyla ulaşabilirsin.</p>
        </div>
      )}

      <nav aria-label="Diğer oyunlar" className="space-y-3">
        <h2 className="text-white font-bold text-base">Diğer oyunlar</h2>
        <div className="flex flex-wrap gap-2">
          {GAMES.filter((g) => g.slug !== currentSlug).map((g) => (
            <Link key={g.slug} href={`/${g.slug}`} className="px-4 py-2 rounded-full border border-slate-800 hover:border-slate-600 text-slate-300 transition-colors">
              {g.title}
            </Link>
          ))}
        </div>
      </nav>
    </section>
  );
}
