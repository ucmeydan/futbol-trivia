'use client';

const safeGetItem = (key: string): string | null => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const safeSetItem = (key: string, value: string): void => {
  try { localStorage.setItem(key, value); } catch { /* ignore */ }
};

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import CrossPromo from '../components/CrossPromo';
import GameLoading from '../components/GameLoading';
import Confetti from 'react-confetti';
const toTitleCase = (str: string) => {
  if (!str) return "";
  return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
};

export default function KariyerYoluClient({ difficulty }: { difficulty: 'kolay' | 'zor' }) {
  const [loaded, setLoaded] = useState(false);
  const [gameQuestions, setGameQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [visibleRows, setVisibleRows] = useState(1);
  const [finalAttempt, setFinalAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isWin, setIsWin] = useState(false);
  const [isError, setIsError] = useState(false);
  const [showStatsPage, setShowStatsPage] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [windowDimension, setWindowDimension] = useState({ width: 1024, height: 768 });
  const [playersData, setPlayersData] = useState<string[]>([]);

  const [stats, setStats] = useState({
    totalGames: 0,
    wins: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, "7+": 0 }
  });

  useEffect(() => {
    import('@/data/players.json').then((m) => setPlayersData(m.default as string[]));
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const d = new Date();
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const mod = difficulty === 'kolay'
        ? await import('@/data/questions-kariyer-yolu-kolay.json')
        : await import('@/data/questions-kariyer-yolu-zor.json');
      if (cancelled) return;
      const questions = mod.default as any[];
      const filtered = questions.filter((q: any) => q.game === "kariyer-yolu" && q.activeDate <= dateStr && q.difficulty === difficulty);
      setGameQuestions(filtered);
      if (filtered.length > 0) {
        loadQuestion(filtered.length - 1, filtered);
      }
      setLoaded(true);
    })();
    return () => { cancelled = true; };
  }, []);

  const loadQuestion = (index: number, questionsList: any[]) => {
    if (index < 0 || index >= questionsList.length) return;
    const question = questionsList[index];
    setCurrentIndex(index);
    const savedSession = safeGetItem(`kariyer_yolu_${difficulty}_session_${question.activeDate}`);
    if (savedSession) {
      const data = JSON.parse(savedSession);
      setVisibleRows(data.visibleRows || question.career.length);
      setIsGameOver(true);
      setIsWin(data.isWin || false);
      setFinalAttempt(data.finalAttempt || 0);
    } else {
      setVisibleRows(1);
      setIsGameOver(false);
      setIsWin(false);
      setFinalAttempt(0);
    }
    setQuery('');
    setSuggestions([]);
  };

  useEffect(() => {
    setWindowDimension({ width: window.innerWidth, height: window.innerHeight });
    const savedStats = safeGetItem(`kariyer_yolu_${difficulty}_stats_v1`);
    if (savedStats) setStats(JSON.parse(savedStats));
  }, []);

  const normalizeText = (text: string) => {
    return text.trim().toLowerCase()
      .replace(/İ/g, 'i').replace(/I/g, 'i').replace(/ı/g, 'i')
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };

  const currentQ = gameQuestions[currentIndex];

  const updateStats = (win: boolean, attempt: number) => {
    if (!currentQ) return;
    const newStats = { ...stats };
    newStats.totalGames += 1;
    if (win) {
      newStats.wins += 1;
      const key = attempt >= 7 ? "7+" : attempt.toString();
      newStats.distribution[key as keyof typeof stats.distribution] += 1;
    }
    setStats(newStats);
    safeSetItem(`kariyer_yolu_${difficulty}_stats_v1`, JSON.stringify(newStats));
    safeSetItem(`kariyer_yolu_${difficulty}_session_${currentQ.activeDate}`, JSON.stringify({
      visibleRows: win ? attempt : currentQ.career.length,
      isWin: win,
      finalAttempt: win ? attempt : 0
    }));
  };

  const handleGuess = (guess: string) => {
    if (isGameOver || !currentQ) return;
    const normGuess = normalizeText(guess);
    const normCorrect = normalizeText(currentQ.correctPlayer);

    if (normGuess === normCorrect) {
      setFinalAttempt(visibleRows);
      setIsWin(true);
      setIsGameOver(true);
      updateStats(true, visibleRows);
      setVisibleRows(currentQ.career.length);
      setTimeout(() => setShowStatsPage(true), 1500);
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 500);
      if (visibleRows < currentQ.career.length) {
        setVisibleRows(prev => prev + 1);
      } else {
        setIsGameOver(true);
        setIsWin(false);
        setFinalAttempt(0);
        updateStats(false, 0);
        setTimeout(() => setShowStatsPage(true), 1500);
      }
    }
    setQuery('');
    setSuggestions([]);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      handleGuess(suggestions[selectedIndex]);
    }
  };

  useEffect(() => {
    if (query.length >= 2) {
      const normalizedQuery = normalizeText(query);
      const uniquePlayers = Array.from(new Set(playersData as string[]));
      const filtered = uniquePlayers
        .filter(p => normalizeText(p).includes(normalizedQuery))
        
      setSuggestions(filtered);
      setSelectedIndex(-1);
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const shareScore = () => {
    if (!currentQ) return;
    let scoreText: string;
    if (isWin) {
      const boxes = Array(finalAttempt).fill('⬛');
      boxes[finalAttempt - 1] = '🟩';
      scoreText = `${boxes.join('')}  ${finalAttempt}. denemede buldum!`;
    } else {
      scoreText = 'Maalesef bilemedim.';
    }
    const text = [
      `⚽ FutbolTrivia — Kariyer Yolu #${currentQ.id} · ${currentQ.activeDate.split('-').reverse().join('.')}`,
      ``,
      scoreText,
      ``,
      `Bugün sen de dene 👇`,
      `futboltrivia.com.tr/kariyer-yolu`,
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const winPercentage = stats.totalGames > 0 ? Math.round((stats.wins / stats.totalGames) * 100) : 0;
  const maxDist = Math.max(...Object.values(stats.distribution), 1);

  if (!currentQ) {
    if (!loaded) {
      return <GameLoading title="Kariyer Yolu" description="Sezon sezon açılan kariyer tablosundan futbolcuyu bul." label="Soru yükleniyor…" />;
    }
    return (
      <div className="max-w-md mx-auto h-screen flex flex-col items-center justify-center p-4 text-white bg-slate-950 text-center">
          <>
            <p className="text-slate-400 text-sm mb-2">Bu seviyede şu anda oynanacak bir soru bulunamadı.</p>
            <Link href="/" className="mt-4 text-red-500 font-bold text-sm hover:underline">← Diğer oyunlara dön</Link>
          </>
      </div>
    );
  }

  if (showStatsPage) {
    return (
      <div className="max-w-md mx-auto min-h-screen flex flex-col p-6 text-white bg-slate-950 font-sans relative overflow-x-hidden justify-center">
        <div className="w-full bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 shadow-2xl relative text-white text-center">
          <button onClick={() => setShowStatsPage(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors">✕</button>
          <h3 className="font-bold text-lg mb-6 text-white">İstatistik</h3>
          <div className="flex justify-between mb-8 border-b border-slate-800 pb-6 text-center">
            <div className="flex-1 text-center">
              <div className="text-2xl font-bold">{stats.totalGames}</div>
              <div className="text-[8px] text-slate-500 font-semibold mt-1 leading-tight">Oynanan oyun</div>
            </div>
            <div className="flex-1 border-x border-slate-800 text-center">
              <div className="text-2xl font-bold text-green-500">{winPercentage}%</div>
              <div className="text-[8px] text-slate-500 font-semibold mt-1 leading-tight">Kazanma yüzdesi</div>
            </div>
            <div className="flex-1 text-center">
              <div className="text-2xl font-bold text-sky-500">{stats.wins}</div>
              <div className="text-[8px] text-slate-500 font-semibold mt-1 leading-tight">Toplam galibiyet</div>
            </div>
          </div>
          <div className="space-y-1.5 mb-8">
            {Object.entries(stats.distribution).map(([attempt, count]) => (
              <div key={attempt} className="flex items-center gap-3">
                <span className="text-[10px] font-bold w-4 text-slate-500 text-left">{attempt}</span>
                <div className="flex-grow bg-slate-950/50 h-5 rounded overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 flex items-center px-2 ${isWin && (attempt === finalAttempt.toString() || (attempt === "7+" && finalAttempt >= 7)) ? 'bg-red-600' : 'bg-slate-700'}`}
                    style={{ width: `${(count / maxDist) * 100 || 5}%` }}
                  >
                    <span className="text-[9px] font-bold text-white">{count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={shareScore} className="w-full bg-white text-black py-4 rounded-2xl font-bold text-sm active:scale-95 transition-all mb-3">
            {copySuccess ? "Kopyalandı!" : "Skoru Paylaş"}
          </button>
          <button onClick={() => setShowStatsPage(false)} className="w-full bg-slate-800 text-white py-3 rounded-xl text-xs font-semibold hover:bg-slate-700 transition-colors">
            Kapat
          </button>
        </div>

      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col game-container text-white bg-slate-950 font-sans relative overflow-x-hidden">
      {isWin && <Confetti width={windowDimension.width} height={windowDimension.height} recycle={false} numberOfPieces={400} style={{ zIndex: 150 }} />}

      <div className="flex justify-between items-start mb-6 relative z-10">
        <Link href="/kariyer-yolu" className="text-slate-400 font-semibold text-sm hover:text-white transition-colors py-2 pr-3 -ml-1">← Geri Dön</Link>
      </div>

      <div className="text-center mb-16 relative z-10">
        <div className="flex items-center justify-center gap-6 mb-2">
          <button onClick={() => loadQuestion(currentIndex - 1, gameQuestions)} disabled={currentIndex <= 0} className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold">‹</button>
          <h1 className="font-bebas text-3xl tracking-normal text-red-600 leading-none">Kariyer Yolu</h1>
          <button onClick={() => loadQuestion(currentIndex + 1, gameQuestions)} disabled={currentIndex >= gameQuestions.length - 1} className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold">›</button>
        </div>
        <span className="font-bebas text-2xl leading-none text-red-600">#{currentQ.id}</span>
      </div>

      <div className="w-full bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl mb-6 relative z-10">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800/50 text-[11px] text-slate-400 tracking-wider">
              <th className="px-4 py-3 font-semibold">Sezon</th>
              <th className="px-4 py-3 font-semibold">Takım</th>
              <th className="px-4 py-3 font-semibold text-center">Maç</th>
              <th className="px-4 py-3 font-semibold text-center">Gol</th>
            </tr>
          </thead>
          <tbody>
            {currentQ.career.map((step: any, index: number) => {
              const isVisible = index < visibleRows;
              const isEven = index % 2 === 0;
              return (
                <tr
                  key={index}
                  className={`border-t border-slate-800/40 transition-colors duration-500 ${isEven ? '' : 'bg-slate-900/30'}`}
                >
                  <td className="px-4 py-3 text-xs font-mono text-slate-400 tabular-nums">
                    {isVisible ? step.season : <span className="text-slate-700">····</span>}
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-slate-100">
                    {isVisible ? step.team : <span className="text-slate-700">····</span>}
                  </td>
                  <td className="px-4 py-3 text-center text-xs font-mono text-slate-400 tabular-nums">
                    {isVisible ? step.apps : <span className="text-slate-700">··</span>}
                  </td>
                  <td className="px-4 py-3 text-center text-xs font-mono text-slate-400 tabular-nums">
                    {isVisible ? `(${step.goals})` : <span className="text-slate-700">(··)</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-auto relative z-10 pb-6">
        {!isGameOver ? (
          <div className="relative font-sans">
            {suggestions.length > 0 && (
              <div className="absolute bottom-full w-full mb-2 bg-slate-800 border border-slate-700 rounded-xl overflow-y-auto max-h-60 z-50 shadow-2xl">
                {suggestions.map((s, i) => (
                  <button key={i} onClick={() => handleGuess(s)} className={`w-full p-3.5 text-left border-b border-slate-700 last:border-0 font-semibold text-white text-sm ${selectedIndex === i ? "bg-red-600" : "hover:bg-red-600"}`}>
                    {toTitleCase(s)}
                  </button>
                ))}
              </div>
            )}
            <input
              value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={handleKeyDown}
              placeholder="Futbolcu ara..."
              className={`w-full p-4 bg-slate-900 rounded-2xl border-2 border-slate-800 focus:border-red-600 outline-none font-bold text-base text-white ${isError ? "border-red-600 animate-shake" : ""}`}
            />
            <div className="flex justify-end mt-3 px-1">
              <button onClick={() => handleGuess("pas")} className="text-amber-400 hover:text-amber-300 font-bold text-xs underline tracking-wide transition-colors">Pas Geç</button>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-slate-900 border-2 border-slate-800 rounded-2xl animate-in zoom-in duration-300 relative font-sans">
            <div className="flex items-center justify-between mb-3 bg-slate-950/50 p-3 rounded-xl border border-slate-800">
              <div className="text-left">
                <p className={`font-bebas text-xl leading-none mb-1 ${isWin ? 'text-green-500' : 'text-red-500'}`}>
                  {isWin ? 'Tebrikler!' : 'Maalesef!'}
                </p>
                <p className="font-bold text-lg text-white tracking-tight">{toTitleCase(currentQ.correctPlayer)}</p>
              </div>
              <button onClick={() => setShowStatsPage(true)} className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-[11px] font-bold transition-colors">İstatistik</button>
            </div>
            <button onClick={shareScore} className="w-full bg-white text-black py-3 rounded-xl font-bold text-xs hover:bg-slate-200 transition-all active:scale-95">
              {copySuccess ? "Kopyalandı!" : "Skoru Paylaş"}
            </button>
            <CrossPromo />
          </div>
        )}
      </div>

    </div>
  );
}