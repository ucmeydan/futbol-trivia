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

const formatName = (name: string) => {
  return name.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const normalizeText = (text: string) => {
  if (!text) return "";
  return text
    .trim()
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .replace(/ı/g, 'i')
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};

export default function Top10Client({ difficulty }: { difficulty: 'kolay' | 'zor' }) {
  const [today, setToday] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [gameQuestions, setGameQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastFoundIdx, setLastFoundIdx] = useState<number | null>(null);

  // hintMode: kullanıcı oyun başında seçer (her iki zorluk seviyesinde de mevcut)
  const [hintMode, setHintMode] = useState<'easy' | 'hard' | null>(null);
  const [query, setQuery] = useState('');
  const [foundIndices, setFoundIndices] = useState<number[]>([]);
  const [lives, setLives] = useState(3);
  const [isActive, setIsActive] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showStatsPopup, setShowStatsPopup] = useState(false);
  const [isWin, setIsWin] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [nextGameTime, setNextGameTime] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [showBigX, setShowBigX] = useState(false);

  const [stats, setStats] = useState({
    totalGames: 0,
    wins: 0,
    totalCorrect: 0,
    distribution: Array(11).fill(0)
  });

  const inputRef = useRef<HTMLInputElement>(null);
  const [windowDimension, setWindowDimension] = useState({ width: 1024, height: 768 });
  const [playersData, setPlayersData] = useState<string[]>([]);
  const [teamsData, setTeamsData] = useState<string[]>([]);
  const [europeanTeamsData, setEuropeanTeamsData] = useState<string[]>([]);
  const [tdData, setTdData] = useState<string[]>([]);
  const [countriesData, setCountriesData] = useState<string[]>([]);
  const [citiesData, setCitiesData] = useState<string[]>([]);
  const [allTeamsData, setAllTeamsData] = useState<string[]>([]);

  const getLetterHint = (name: string) => {
    return name.split('').map(char => (char === ' ' ? '\u00A0\u00A0' : '_')).join(' ');
  };

  useEffect(() => {
    const d = new Date();
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    setToday(dateStr);

    let cancelled = false;
    (async () => {
      const [
        mod,
        playersM, teamsM, euM, tdM, countriesM, citiesM, allTeamsM,
      ] = await Promise.all([
        difficulty === 'kolay'
          ? import('@/data/questions-top10-kolay.json')
          : import('@/data/questions-top10-zor.json'),
        import('@/data/players.json'),
        import('@/data/teams.json'),
        import('@/data/european_teams.json'),
        import('@/data/td.json'),
        import('@/data/countries.json'),
        import('@/data/cities.json'),
        import('@/data/all_teams.json'),
      ]);
      if (cancelled) return;
      setPlayersData(playersM.default as string[]);
      setTeamsData(teamsM.default as string[]);
      setEuropeanTeamsData(euM.default as string[]);
      setTdData(tdM.default as string[]);
      setCountriesData(countriesM.default as string[]);
      setCitiesData(citiesM.default as string[]);
      setAllTeamsData(allTeamsM.default as string[]);
      const questions = mod.default as any[];
      const filtered = questions.filter((q: any) => q.game === "top10" && q.activeDate <= dateStr && q.difficulty === difficulty);
      setGameQuestions(filtered);

      if (filtered.length > 0) {
        const latestIdx = filtered.length - 1;
        checkAndLoadQuestion(latestIdx, filtered);
      }

      setLoaded(true);
    })();
    return () => { cancelled = true; };
  }, []);

  const checkAndLoadQuestion = (index: number, questionsList: any[]) => {
    if (index < 0 || index >= questionsList.length) return;

    setCurrentIndex(index);
    const question = questionsList[index];
    const savedSession = safeGetItem(`top10_${difficulty}_session_${question.activeDate}`);

    if (savedSession) {
      const data = JSON.parse(savedSession);
      setFoundIndices(data.foundIndices || []);
      setIsWin(data.isWin || false);
      setLives(data.lives ?? 3);
      setHintMode(data.hintMode || 'hard');
      setIsGameOver(true);
    } else {
      setFoundIndices([]);
      setLives(3);
      setIsGameOver(false);
      setIsWin(false);
      setHintMode(null);
    }
    setQuery('');
    setShowAll(false);
    setLastFoundIdx(null);
    setSuggestions([]);
  };

  useEffect(() => {
    if (typeof window !== 'undefined') { setWindowDimension({ width: window.innerWidth, height: window.innerHeight }); }
    const savedStats = safeGetItem(`top10_${difficulty}_stats_v2`);
    if (savedStats) setStats(JSON.parse(savedStats));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const tomorrow = new Date();
      tomorrow.setHours(24, 0, 0, 0);
      const diff = tomorrow.getTime() - now.getTime();
      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      setNextGameTime(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentQ = gameQuestions[currentIndex];

  const finishGame = (winStatus: boolean, latestFoundIndices?: number[]) => {
    const indicesToSave = latestFoundIndices ?? foundIndices;
    setIsGameOver(true);
    setIsActive(false);
    setIsWin(winStatus);
    const finalScore = winStatus ? 10 : indicesToSave.length;

    if (currentQ) {
      safeSetItem(`top10_${difficulty}_session_${currentQ.activeDate}`, JSON.stringify({
        foundIndices: indicesToSave,
        isWin: winStatus,
        lives: lives,
        hintMode: hintMode,
      }));

      const newStats = { ...stats };
      newStats.totalGames += 1;
      if (winStatus) newStats.wins += 1;
      newStats.totalCorrect += finalScore;
      newStats.distribution[finalScore] += 1;
      setStats(newStats);
      safeSetItem(`top10_${difficulty}_stats_v2`, JSON.stringify(newStats));
    }
    setShowStatsPopup(true);
  };

  const handleGuess = (guess: string) => {
    if (isGameOver || !currentQ) return;
    const normGuess = normalizeText(guess);
    const idx = currentQ.targets.findIndex((t: string) => normalizeText(t) === normGuess);

    if (idx !== -1 && !foundIndices.includes(idx)) {
      setLastFoundIdx(idx);
      setTimeout(() => {
        const newFound = [...foundIndices, idx];
        setFoundIndices(newFound);
        setLastFoundIdx(null);
        if (newFound.length === currentQ.targets.length) finishGame(true, newFound);
      }, 600);
    } else {
      setIsError(true);
      setShowBigX(true);
      const newLives = lives - 1;
      setLives(newLives);
      setTimeout(() => { setIsError(false); setShowBigX(false); }, 500);
      if (newLives <= 0) finishGame(false);
    }
    setQuery('');
    setSuggestions([]);
  };

  useEffect(() => {
    if (query.length >= 2 && currentQ) {
      let sourceData: string[] = [];
      if (currentQ.type === 'player') sourceData = playersData as string[];
      else if (currentQ.type === 'team' || currentQ.type === 'team-tr') sourceData = teamsData as string[];
      else if (currentQ.type === 'team-eu') sourceData = europeanTeamsData as string[];
      else if (currentQ.type === 'td') sourceData = tdData as string[];
      else if (currentQ.type === 'country') sourceData = countriesData as string[];
      else if (currentQ.type === 'city') sourceData = citiesData as string[];
      else if (currentQ.type === 'team-all') sourceData = allTeamsData as string[];

      const normalizedQuery = normalizeText(query);
      const filtered = Array.from(new Set(sourceData))
        .filter(item => normalizeText(item).includes(normalizedQuery))
        .filter(item => !foundIndices.some(idx => normalizeText(currentQ.targets[idx]) === normalizeText(item)))
        

      setSuggestions(filtered);
      setSelectedIndex(0);
    } else {
      setSuggestions([]);
    }
  }, [query, foundIndices, currentQ]);

  if (!currentQ) {
    if (!loaded) {
      return <GameLoading title="Top 10" description="Sorulan kategorideki 10 ismi bul; 3 yanlış hakkın var." label="Soru yükleniyor…" />;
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

  // İpucu seçim ekranı — oyun başlamadan önce, her iki zorluk seviyesinde gösterilir
  if (hintMode === null && !isGameOver) {
    return (
      <div className="max-w-md mx-auto min-h-screen flex flex-col items-center justify-start pt-10 p-5 text-white bg-slate-950 overflow-y-auto pb-10">

        {/* Navigasyon */}
        <div className="flex items-center justify-center gap-4 mb-2 w-full">
          <button
            onClick={() => checkAndLoadQuestion(currentIndex - 1, gameQuestions)}
            disabled={currentIndex === 0}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold"
            aria-label="Önceki soru"
          >‹</button>
          <span className="font-bebas text-2xl leading-none text-red-600">#{currentQ.id}</span>
          <button
            onClick={() => checkAndLoadQuestion(currentIndex + 1, gameQuestions)}
            disabled={currentIndex === gameQuestions.length - 1}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold"
            aria-label="Sonraki soru"
          >›</button>
        </div>

        <h2 className="mb-12 text-base font-bold text-slate-100 px-4 leading-tight text-center">
          "{currentQ.title}"
        </h2>

        <p className="text-slate-500 text-[11px] font-bold tracking-wide mb-6">İpucu Tercihi</p>

        <div className="flex flex-col gap-3 w-full">
          <button
            onClick={() => setHintMode('easy')}
            className="group flex items-center gap-4 p-5 bg-slate-900/60 border border-slate-800 hover:border-green-500/50 hover:bg-green-600/5 rounded-2xl transition-all duration-300 active:scale-95 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0 group-hover:bg-green-500/20 transition-colors">
              <svg className="w-5 h-5 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7Z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-base text-green-400 group-hover:text-green-300 transition-colors">İpucu Açık</p>
              <p className="text-slate-500 text-xs mt-0.5 group-hover:text-slate-400 transition-colors">
                Her cevabın kaç harften oluştuğunu görebilirsin.
              </p>
            </div>
          </button>

          <button
            onClick={() => setHintMode('hard')}
            className="group flex items-center gap-4 p-5 bg-slate-900/60 border border-slate-800 hover:border-red-500/50 hover:bg-red-600/5 rounded-2xl transition-all duration-300 active:scale-95 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:bg-red-500/20 transition-colors">
              <svg className="w-5 h-5 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13.875 18.825A10.05 10.05 0 0 1 12 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 0 1 4.021-5.293M9.88 9.88a3 3 0 1 0 4.243 4.243M3 3l18 18" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-base text-red-400 group-hover:text-red-300 transition-colors">İpucu Kapalı</p>
              <p className="text-slate-500 text-xs mt-0.5 group-hover:text-slate-400 transition-colors">
                Hiçbir ipucu yok. Tamamen hafızana güvenmelisin!
              </p>
            </div>
          </button>
        </div>

        <Link href="/top10" className="mt-10 text-slate-600 hover:text-slate-400 transition-colors text-xs font-semibold">
          ← Zorluk seçimine dön
        </Link>
      </div>
    );
  }

  const shareScore = () => {
    if (!currentQ) return;
    const grid = currentQ.targets.map((_: any, i: number) =>
      foundIndices.includes(i) ? '🟩' : '⬛'
    ).join('');
    const text = [
      `⚽ FutbolTrivia — Top 10 #${currentQ.id} · ${currentQ.activeDate.split('-').reverse().join('.')}`,
      ``,
      currentQ.title,
      ``,
      `${grid}  ${foundIndices.length}/${currentQ.targets.length}`,
      ``,
      `Bugün sen de dene 👇`,
      `futboltrivia.com.tr/top10`,
    ].join('\n');
    navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const maxDist = Math.max(...stats.distribution, 1);
  const correctRate = Math.round((stats.totalCorrect / (stats.totalGames * 10 || 1)) * 100);

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col game-container text-white bg-slate-950 relative overflow-y-auto">
      {isWin && <Confetti width={windowDimension.width} height={windowDimension.height} recycle={false} numberOfPieces={300} style={{ zIndex: 150 }} />}

      {showBigX && (
        <div className="absolute inset-0 flex items-center justify-center z-[100] pointer-events-none" aria-hidden="true">
          <span className="text-red-600 text-9xl font-bebas animate-pop-out opacity-80 select-none">✕</span>
        </div>
      )}

      {/* Üst bar */}
      <div className="flex justify-between items-start mb-2 relative z-10">
        <Link href="/top10" className="text-slate-400 font-semibold text-sm hover:text-white transition-colors py-2 pr-3 -ml-1">← Geri Dön</Link>
        <div className="flex flex-col items-end">
          <div className="flex gap-1 mb-1" aria-label={`${lives} can kaldı`}>
            {[...Array(3)].map((_, i) => (
              <span key={i} className={`text-base transition-all duration-300 ${i < lives ? 'opacity-100' : 'opacity-20 grayscale'}`}>❤️</span>
            ))}
          </div>
          {lives === 1 && !isGameOver && (
            <span className="text-[10px] font-bold text-red-500 animate-pulse italic">SON HAKKIN!</span>
          )}
        </div>
      </div>

      {/* Soru başlığı */}
      <div className="text-center mb-3 relative z-10">
        <div className="flex items-center justify-center gap-4 mb-0.5">
          <button
            onClick={() => checkAndLoadQuestion(currentIndex - 1, gameQuestions)}
            disabled={currentIndex === 0 || isActive}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold"
            aria-label="Önceki soru"
          >‹</button>
          <div className="font-bebas text-2xl leading-none text-red-600">#{currentQ.id}</div>
          <button
            onClick={() => checkAndLoadQuestion(currentIndex + 1, gameQuestions)}
            disabled={currentIndex === gameQuestions.length - 1 || isActive}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold"
            aria-label="Sonraki soru"
          >›</button>
        </div>
        <h2 className="text-base font-bold leading-tight mb-2 px-2 text-slate-100 tracking-tight">{currentQ.title}</h2>
      </div>

      {/* Liste */}
      <div className="flex-grow mb-3 px-1 relative z-10 space-y-1">
        {currentQ.targets.map((name: string, i: number) => {
          const isFound = foundIndices.includes(i);
          const isJustFound = lastFoundIdx === i;

          return (
            <div
              key={i}
              className={`relative flex items-center justify-center h-9 px-4 rounded-xl border transition-all duration-500 overflow-hidden ${
                isFound
                  ? 'bg-green-600/10 border-green-500/30'
                  : showAll
                  ? 'bg-red-600/10 border-red-500/30'
                  : 'bg-slate-900/40 border-slate-900'
              }`}
            >
              {isJustFound && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500 to-transparent animate-shimmer z-20" aria-hidden="true" />
              )}
              {isFound || showAll ? (
                <div className="flex items-center w-full animate-slide-in">
                  <span className="font-bold text-xs w-5 text-red-500">{i + 1}.</span>
                  <span className="text-xs font-semibold tracking-tight text-white truncate">{formatName(name)}</span>
                  {isFound
                    ? <span className="ml-auto text-green-400 text-[10px]">✓</span>
                    : <span className="ml-auto text-red-400 text-[10px]">✕</span>
                  }
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-700 text-xs">{i + 1}</span>
                  <span className={`text-white transition-opacity duration-300 ${hintMode === 'easy' ? 'font-mono text-sm tracking-tighter opacity-40' : 'opacity-0'}`}>
                    {hintMode === 'easy' ? getLetterHint(name) : '???'}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* İstatistik popup */}
      {showStatsPopup && (
        <div className="absolute inset-0 bg-slate-950/90 z-[110] flex items-center justify-center p-6 animate-in fade-in duration-500">
          <div className="w-full bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 shadow-2xl relative text-white text-center">
            <button
              onClick={() => setShowStatsPopup(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors text-lg"
              aria-label="Kapat"
            >✕</button>
            <h3 className="font-bold text-lg mb-6">İstatistik</h3>

            <div className="flex justify-between mb-6 border-b border-slate-800 pb-6 text-center">
              <div className="flex-1">
                <div className="text-2xl font-bold">{stats.totalGames}</div>
                <div className="text-[9px] text-slate-500 font-semibold mt-1 leading-tight">Oynanan oyun</div>
              </div>
              <div className="flex-1 border-x border-slate-800">
                <div className="text-2xl font-bold text-green-400">{Math.round((stats.wins / (stats.totalGames || 1)) * 100)}%</div>
                <div className="text-[9px] text-slate-500 font-semibold mt-1 leading-tight">Kazanma yüzdesi</div>
              </div>
              <div className="flex-1">
                <div className="text-2xl font-bold text-sky-400">{correctRate}%</div>
                <div className="text-[9px] text-slate-500 font-semibold mt-1 leading-tight">Doğru cevap yüzdesi</div>
              </div>
            </div>

            <div className="space-y-1.5 mb-6">
              {stats.distribution.map((count, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[10px] font-bold w-3 text-slate-500 text-right">{i}</span>
                  <div className="flex-grow bg-slate-950/50 h-5 rounded overflow-hidden">
                    <div
                      className={`h-full transition-all duration-700 ${i === (isWin ? 10 : foundIndices.length) ? 'bg-red-600' : 'bg-slate-700'}`}
                      style={{ width: `${(count / maxDist) * 100 || 5}%` }}
                    >
                      <span className="text-[9px] font-bold px-2 flex items-center h-full text-white">{count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-950/50 rounded-2xl border border-slate-800 mb-4 text-left">
              <div>
                <p className="text-slate-500 text-[10px] font-semibold">Sıradaki soru</p>
                <p className="font-bold text-lg text-white mt-1 leading-none tabular-nums">{nextGameTime}</p>
              </div>
              {!isWin && !showAll && (
                <button
                  onClick={() => { setShowAll(true); setShowStatsPopup(false); }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-[11px] font-bold transition-colors"
                >
                  Cevapları Gör
                </button>
              )}
            </div>

            <button
              onClick={shareScore}
              className="w-full bg-white text-black py-4 rounded-2xl font-bold text-sm active:scale-95 transition-transform"
            >
              {copySuccess ? 'Kopyalandı!' : 'Skoru Paylaş'}
            </button>
          </div>
        </div>
      )}

      {/* Giriş / oyun sonu */}
      <div className="mt-auto relative z-10 pb-4">
        {!isGameOver ? (
          <div className="relative">
            {suggestions.length > 0 && (
              <div className="absolute bottom-full w-full mb-2 bg-slate-800 border border-slate-700 rounded-xl overflow-y-auto max-h-60 z-50 shadow-2xl">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleGuess(s)}
                    className={`w-full p-3.5 text-left border-b border-slate-700/60 last:border-0 font-semibold text-white text-sm transition-colors ${selectedIndex === i ? 'bg-red-600' : 'hover:bg-red-600/80'}`}
                  >
                    {formatName(s)}
                  </button>
                ))}
              </div>
            )}
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => { setQuery(e.target.value); if (e.target.value.length > 0) setIsActive(true); }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(prev => Math.min(prev + 1, suggestions.length - 1)); }
                if (e.key === 'ArrowUp')   { e.preventDefault(); setSelectedIndex(prev => Math.max(prev - 1, 0)); }
                if (e.key === 'Enter' && suggestions[selectedIndex]) handleGuess(suggestions[selectedIndex]);
              }}
              placeholder={currentQ?.type.startsWith('team') ? 'Takım ara...' : currentQ?.type === 'td' ? 'Teknik direktör ara...' : currentQ?.type === 'country' ? 'Ülke ara...' : currentQ?.type === 'city' ? 'Şehir ara...' : 'Futbolcu ara...'}
              className={`w-full p-4 bg-slate-900 rounded-2xl border-2 outline-none font-bold text-base text-white placeholder:text-slate-600 transition-colors ${
                isError ? 'border-red-600 animate-shake' : 'border-slate-800 focus:border-red-600'
              }`}
            />
          </div>
        ) : (
          <div className="p-4 bg-slate-900 rounded-2xl border-2 border-slate-800 animate-in zoom-in duration-300">
            <div className="flex items-center justify-between mb-3 bg-slate-950/50 p-3 rounded-xl border border-slate-800">
              <div className="text-left">
                <p className="text-slate-500 text-[10px] font-semibold tracking-wide">Sıradaki soru</p>
                <p className="font-bold text-lg text-white mt-1 leading-none tabular-nums">{nextGameTime}</p>
              </div>
              <button
                onClick={() => setShowStatsPopup(true)}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-[11px] font-bold transition-colors"
              >
                İstatistik
              </button>
            </div>
            <button
              onClick={shareScore}
              className="w-full bg-white text-black py-3 rounded-xl font-bold text-xs hover:bg-slate-100 transition-colors active:scale-95"
            >
              {copySuccess ? 'Kopyalandı!' : 'Skoru Paylaş'}
            </button>
            <CrossPromo />
          </div>
        )}
      </div>

    </div>
  );
}
