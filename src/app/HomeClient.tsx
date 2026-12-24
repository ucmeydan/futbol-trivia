'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const SEHIRLER_URL = 'https://sehirlerkapisiyor.com.tr';
const POPUP_KEY = 'sehirler_popup_dismissed';

function SehirlerPopup({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sehirler-popup-title"
        className="relative w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-6 duration-400"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Kapat butonu */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors text-lg leading-none"
          aria-label="Kapat"
        >✕</button>

        {/* İkon + Başlık */}
        <div className="flex items-center gap-4 mb-4 pr-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/sehirler-kapisiyor.png" alt="" width={56} height={56} className="w-14 h-14 rounded-2xl shadow-lg shrink-0" />
          <div>
            <p className="text-xs font-semibold text-amber-400 mb-0.5">Yeni oyunumuz</p>
            <h2 id="sehirler-popup-title" className="text-lg font-bold text-white leading-tight">Şehirler Kapışıyor</h2>
          </div>
        </div>

        <p className="text-slate-300 text-sm leading-relaxed mb-5">
          81 ilin bilgi yarışması! Şehrini seç, başka bir şehirden rakibinle 5 soruda kapış, şehrini zirveye taşı. Ücretsiz, üyelik yok.
        </p>

        <a
          href={SEHIRLER_URL}
          target="_blank"
          rel="noopener"
          className="flex items-center justify-center gap-2 w-full bg-amber-400 hover:bg-amber-300 active:scale-95 transition-all duration-150 rounded-2xl px-5 py-3.5 shadow-lg text-slate-950 text-base font-bold"
          onClick={onClose}
        >
          Şehrin için oyna
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}

const GAMES = [
  {
    href: '/listeyi-tamamla',
    title: 'Listeyi Tamamla',
    description: 'Günlük soruda kaç doğru cevap bulabilirsin? Tahmin yazmaya başladıktan sonra 90 saniyelik süren başlayacak.',
    detail: 'Her doğru cevap sana +5 saniye kazandırır.',
    detailHighlight: '+5 saniye',
    decorNumber: '90',
    accentColor: 'green',
    icon: (
      <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center opacity-90 shrink-0 relative" aria-hidden="true">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
          <path className="text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path className="text-green-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="80, 100" strokeLinecap="round" />
        </svg>
        <div className="font-bebas text-3xl md:text-4xl text-white relative z-10 tracking-tighter">90</div>
      </div>
    ),
  },
  {
    href: '/top10',
    title: 'Top 10',
    description: 'Hafızanı zorla! Belirli bir istatistik kategorisine ait 10 ismi tahmin etmeye çalış.',
    detail: 'Süreli olmayan bu modda 3 defa yanlış tahmin yaparsan oyun sona erer.',
    detailHighlight: null,
    decorNumber: '10',
    accentColor: 'amber',
    icon: (
      <div className="w-14 h-14 md:w-16 md:h-16 flex flex-col gap-1 md:gap-1.5 p-2 md:p-3 bg-slate-950/50 rounded-xl border border-slate-800 opacity-90 shrink-0" aria-hidden="true">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-1 md:gap-1.5 items-center">
            <div className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-sm ${i < 2 ? 'bg-amber-400' : 'bg-slate-700'}`} />
            <div className={`h-1.5 md:h-2 flex-grow rounded ${i < 2 ? 'bg-white/80' : 'bg-slate-800'}`} />
          </div>
        ))}
      </div>
    ),
  },
  {
    href: '/kariyer-yolu',
    title: 'Kariyer Yolu',
    description: "Yolu Türkiye'den geçmiş oyuncuları daha önce oynadıkları takımlardan bulmaya çalış.",
    detail: 'Her tahminde yeni bir sezon açılacak. Bakalım doğru oyuncuyu kaçıncı denemede bulabileceksin.',
    detailHighlight: null,
    decorNumber: '?',
    accentColor: 'sky',
    icon: (
      <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center bg-slate-950/50 rounded-xl border border-slate-800 opacity-90 shrink-0" aria-hidden="true">
        <svg className="w-7 h-7 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 6h18M3 12h12M3 18h6" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
  {
    href: '/kadro-bul',
    title: 'Kadro Bul',
    isNew: true,
    description: 'Verilen tarihte oynanmış maçtaki 11 futbolcuyu eksiksiz olarak hatırlayabilir misin? Forma numaraları ipucu olarak verilir.',
    detail: 'Her oyuncu için 6 tahmin hakkın var. Türk oyuncular isimleriyle, yabancılar soy isimleriyle sorulur.',
    detailHighlight: null,
    decorNumber: '11',
    accentColor: 'orange',
    icon: (
      <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center bg-slate-950/50 rounded-xl border border-slate-800 opacity-90 shrink-0" aria-hidden="true">
        <svg viewBox="0 0 56 58" width="36" height="38" fill="none">
          <path d="M22,5 L11,9 L2,24 L2,35 L12,31 L13,52 L28,52 L28,5 Q25,15 22,5Z" fill="#DC2626" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
          <path d="M34,5 L45,9 L54,24 L54,35 L44,31 L43,52 L28,52 L28,5 Q31,15 34,5Z" fill="#F1F5F9" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
        </svg>
      </div>
    ),
  },
];

const accentMap: Record<string, string> = {
  green:  'hover:border-green-500/50 hover:shadow-[0_0_40px_-10px_rgba(34,197,94,0.2)] group-hover:text-green-400',
  amber:  'hover:border-amber-400/50 hover:shadow-[0_0_40px_-10px_rgba(251,191,36,0.2)] group-hover:text-amber-400',
  sky:    'hover:border-sky-500/50 hover:shadow-[0_0_40px_-10px_rgba(14,165,233,0.2)] group-hover:text-sky-400',
  red:    'hover:border-red-500/50 hover:shadow-[0_0_40px_-10px_rgba(239,68,68,0.2)] group-hover:text-red-500',
  orange: 'hover:border-orange-500/50 hover:shadow-[0_0_40px_-10px_rgba(249,115,22,0.2)] group-hover:text-orange-400',
};

const ctaColorMap: Record<string, string> = {
  green:  'text-green-500',
  amber:  'text-amber-400',
  sky:    'text-sky-400',
  red:    'text-red-500',
  orange: 'text-orange-400',
};

export default function HomeClient() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    try {
      const d = new Date();
      const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (localStorage.getItem(POPUP_KEY) !== today) {
        setShowPopup(true);
      }
    } catch {}
  }, []);

  const handleClose = () => {
    setShowPopup(false);
    try {
      const d = new Date();
      const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      localStorage.setItem(POPUP_KEY, today);
    } catch {}
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans flex flex-col items-center relative overflow-hidden">
      {showPopup && <SehirlerPopup onClose={handleClose} />}

      {/* Arka plan ışık efekti */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-red-600/8 blur-[140px] pointer-events-none" aria-hidden="true" />
      <div className="absolute top-48 left-1/4 w-64 h-64 bg-red-600/5 blur-[100px] pointer-events-none rounded-full" aria-hidden="true" />

      {/* Hero */}
      <div className="text-center mt-12 md:mt-20 mb-14 animate-in fade-in slide-in-from-bottom-4 duration-1000 relative z-10 w-full px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-center gap-5 mb-5">
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-transparent">
            Futbol Trivia
          </h1>
          <div
            className="flex w-14 h-14 md:w-16 md:h-16 mx-auto md:mx-0 border-2 border-slate-800 rounded-2xl items-center justify-center bg-slate-900 rotate-12 shadow-xl shadow-black/40 shrink-0"
            aria-hidden="true"
          >
            <svg className="w-8 h-8 md:w-10 md:h-10 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17M14 14.66V17M18 4H6v7a6 6 0 0 0 12 0V4Z" />
            </svg>
          </div>
        </div>

        <p className="text-slate-500 text-sm md:text-base font-medium tracking-wide mb-7">
          Türkiye'nin en güncel futbol bilgi yarışması platformu
        </p>

        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-red-600/10 border border-red-500/20 mb-7 shadow-inner">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" aria-hidden="true" />
          <span className="text-sm md:text-base font-bold text-red-500 tracking-wide">Süper Lig Özel</span>
        </div>

        <p className="text-slate-400 text-base md:text-lg font-light italic max-w-lg mx-auto leading-relaxed">
          Her gün yenilenen sorularla futbol bilgini test et.
        </p>
      </div>

      {/* Oyun kartları */}
      <section aria-label="Oyunlar" className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl relative z-10 px-4">
        {GAMES.map((game) => {
          const hoverClass = accentMap[game.accentColor];
          const ctaColor = ctaColorMap[game.accentColor];
          const hoverTitleColor = ctaColor.replace('text-', 'group-hover:text-');
          return (
            <Link
              key={game.href}
              href={game.href}
              prefetch={false}
              className={`group relative overflow-hidden bg-slate-900/50 border border-slate-800/80 p-6 md:p-8 rounded-3xl transition-all duration-500 ${hoverClass}`}
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 pt-1">
                    <h2 className={`text-2xl md:text-3xl font-bold transition-colors duration-300 text-white ${hoverTitleColor}`}>
                      {game.title}
                    </h2>
                    {'isNew' in game && game.isNew && (
                      <span className="animate-pulse text-[10px] font-bold tracking-wider text-orange-400 uppercase leading-none mt-1">
                        yeni
                      </span>
                    )}
                  </div>
                  {game.icon}
                </div>

                <div className="space-y-2">
                  <p className="text-white/80 text-xs font-semibold tracking-wide">Nasıl oynanır?</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{game.description}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {game.detailHighlight
                      ? game.detail.split(game.detailHighlight).map((part, i, arr) =>
                          i < arr.length - 1 ? (
                            <span key={i}>{part}<span className="text-green-400 font-bold">{game.detailHighlight}</span></span>
                          ) : part
                        )
                      : game.detail}
                  </p>
                </div>

                <div className={`flex items-center text-xs font-bold tracking-wide mt-7 ${ctaColor}`} aria-hidden="true">
                  Hemen oyna
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
                </div>
              </div>

              <div
                className="absolute -right-4 -bottom-4 font-bebas text-[7rem] md:text-[8rem] font-black text-white/[0.03] pointer-events-none select-none leading-none"
                aria-hidden="true"
              >
                {game.decorNumber}
              </div>
            </Link>
          );
        })}
      </section>

      {/* Diğer oyunumuz */}
      <section aria-label="Diğer oyunumuz" className="w-full max-w-5xl relative z-10 px-4 mt-6">
        <a
          href={SEHIRLER_URL}
          target="_blank"
          rel="noopener"
          className="group flex items-center gap-4 md:gap-6 bg-slate-900/50 border border-slate-800/80 hover:border-amber-400/50 p-5 md:p-6 rounded-3xl transition-all duration-500"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/sehirler-kapisiyor.png" alt="" width={64} height={64} loading="lazy" className="w-14 h-14 md:w-16 md:h-16 rounded-2xl shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-amber-400 mb-0.5">Yeni oyunumuz</p>
            <h2 className="text-lg md:text-2xl font-bold text-white group-hover:text-amber-400 transition-colors duration-300">Şehirler Kapışıyor</h2>
            <p className="text-slate-400 text-sm leading-relaxed mt-1">81 ilin bilgi yarışması. Şehrini seç, başka bir şehirden rakibinle 5 soruda kapış.</p>
          </div>
          <span className="ml-auto text-amber-400 text-xl transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
        </a>
      </section>

      {/* SEO içerik bloğu */}
      <section aria-label="Platform hakkında" className="w-full max-w-5xl relative z-10 px-4 mt-20">
        <div className="border-t border-slate-900 pt-12 pb-4">
          <h2 className="text-slate-600 text-xs tracking-wide mb-8">FutbolTrivia hakkında</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-sm text-slate-600 leading-relaxed font-light mb-10">
            <div>
              <h3 className="text-slate-500 font-normal mb-3">Süper Lig odaklı içerik</h3>
              <p>
                FutbolTrivia, Süper Lig tarihine ve Türkiye'den geçmiş futbolculara odaklanan
                günlük bilgi yarışması platformudur. Milli takım kadroları, Avrupa kupalarındaki
                Türk kulüpleri, tarihin unutulmaz transferleri ve kariyer yolculukları soru
                havuzumuzun temelini oluşturur.
              </p>
            </div>
            <div>
              <h3 className="text-slate-500 font-normal mb-3">Her gün yenilenen dört oyun</h3>
              <p>
                Listeyi Tamamla, Top 10, Kariyer Yolu ve Kadro Bul olmak üzere dört farklı oyun
                modülü her gün güncellenir. Her modül farklı bir futbol bilgisi boyutunu test eder:
                zamana karşı yarışma, istatistik listeleri, kariyer geçmişi ve 11 kişilik kadro
                tahminleri. Kayıt gerektirmez, ücretsizdir.
              </p>
            </div>
            <div>
              <h3 className="text-slate-500 font-normal mb-3">Kişisel istatistikler</h3>
              <p>
                Oyun başına tahmin dağılımın, kazanma yüzdesi ve günlük serilerin tarayıcında
                saklanır. Her oturumda kendi gelişimini takip edebilir, hangi oyun modülünde
                daha güçlü olduğunu görebilirsin. Arşiv navigasyonuyla geçmiş soruları
                tekrar oynayarak kaçırdığın günleri tamamlayabilirsin.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-sm text-slate-600 leading-relaxed font-light">
            <div>
              <h3 className="text-slate-500 font-normal mb-3">Türk futbolunun tarihi</h3>
              <p>
                Sorularımız yalnızca güncel sezonu değil, Süper Lig'in kuruluşundan bugüne
                uzanan geniş bir dönemi kapsar. 1959'dan itibaren Türk futbolunda iz bırakan
                kulüpler, efsane oyuncular ve tarihin dönüm noktaları soru havuzumuzda yer alır.
              </p>
            </div>
            <div>
              <h3 className="text-slate-500 font-normal mb-3">Nasıl oynanır?</h3>
              <p>
                Ana sayfadaki dört oyundan birini seç ve oynamaya başla. Listeyi Tamamla'da
                90 saniyeyle yarışırsın, Top 10'da 3 yanlış hakkın vardır, Kariyer Yolu'nda
                kariyer tablosunu adım adım açarsın. Kadro Bul'da ise gerçek bir maçın
                11 futbolcusunu Wordle mantığıyla tahmin edersin — her oyuncu için 6 hakkın var.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full mt-auto pt-16 pb-12 relative z-10 border-t border-slate-900/50">
        <div className="max-w-5xl mx-auto px-6">
          <nav
            aria-label="Alt navigasyon"
            className="flex flex-col md:flex-row items-center justify-center gap-y-4 md:gap-x-12 mb-10 text-sm font-medium text-slate-500"
          >
            <Link href="/hakkimizda" prefetch={false} className="hover:text-white transition-colors px-2">Hakkımızda</Link>
            <span className="hidden md:block text-slate-800" aria-hidden="true">•</span>
            <Link href="/sss" prefetch={false} className="hover:text-white transition-colors px-2">SSS</Link>
            <span className="hidden md:block text-slate-800" aria-hidden="true">•</span>
            <Link href="/iletisim" prefetch={false} className="hover:text-white transition-colors px-2">İletişim</Link>
            <span className="hidden md:block text-slate-800" aria-hidden="true">•</span>
            <Link href="/gizlilik" prefetch={false} className="hover:text-white transition-colors px-2">Gizlilik Politikası</Link>
            <span className="hidden md:block text-slate-800" aria-hidden="true">•</span>
            <Link href="/kullanim-sartlari" prefetch={false} className="hover:text-white transition-colors px-2">Kullanım Koşulları</Link>
          </nav>
          <p className="text-center text-slate-700 text-[10px] tracking-wide font-mono">
            © 2026 Futbol Trivia · Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </main>
  );
}
