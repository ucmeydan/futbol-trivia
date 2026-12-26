import { withUtm } from '@/lib/promo';

const PROMOS = [
  {
    url: 'https://sehirlerkapisiyor.com.tr',
    title: 'Futbolda iyisin. Peki genel kültürde?',
    text: '81 il yarışıyor! Şehrini seç, 5 soruda rakibini geç ve şehrini zirveye taşı.',
    cta: 'Şehrin İçin Yarış',
  },
  {
    url: 'https://taraftarlaryarisiyor.com',
    title: 'Takımın için yarış',
    text: 'Takımını seç, başka bir takımın taraftarıyla 5 soruda yarış.',
    cta: 'Taraftarlar Yarışıyor',
  },
];

// Yalnızca oyun bittikten sonra, normal sayfa akışı içinde gösterilir.
export default function CrossPromo() {
  return (
    <aside aria-label="Diğer oyunlarımız" className="mt-3 space-y-2 text-left">
      <p className="text-slate-500 text-[10px] font-semibold tracking-wide px-1">Diğer oyunlarımız</p>
      {PROMOS.map((p) => (
        <a
          key={p.url}
          href={withUtm(p.url, 'game_end')}
          target="_blank"
          rel="noopener"
          className="block p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400/50 transition-colors"
        >
          <span className="block text-sm font-bold text-white">{p.title}</span>
          <span className="block text-xs text-slate-400 mt-0.5 leading-relaxed">{p.text}</span>
          <span className="block text-xs font-bold text-amber-400 mt-1.5">{p.cta} →</span>
        </a>
      ))}
    </aside>
  );
}
