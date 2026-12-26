'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import CrossPromo from '../components/CrossPromo';
import GameLoading from '../components/GameLoading';
import Confetti from 'react-confetti';
import questionsKolayRaw from '@/data/questions-kadro-bul-kolay.json';
import questionsZorRaw from '@/data/questions-kadro-bul-zor.json';

const safeGetItem = (key: string): string | null => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const safeSetItem = (key: string, value: string): void => {
  try { localStorage.setItem(key, value); } catch { /* ignore */ }
};

// ─── Types ───────────────────────────────────────────────────────────────────

type PlayerData = {
  number: number;
  answer: string;
};

type MatchData = {
  id: number;
  difficulty?: 'kolay' | 'zor';
  activeDate: string;
  league: string;
  season: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  penaltyNote?: string;
  matchDate: string;
  targetTeam: string;
  teamColor: string;
  teamColorSecondary?: string;
  teamColorSplit?: string;
  formation: number[];
  players: PlayerData[];
};

type LetterResult = 'correct' | 'present' | 'absent';

type PlayerState = {
  guesses: string[];
  results: LetterResult[][];
  status: 'pending' | 'solved' | 'failed';
};

const DIST_KEYS = ['11', '12-15', '16-20', '21-30', '31-40', '41-50', '50+'] as const;
type DistKey = typeof DIST_KEYS[number];

type Stats = {
  totalGames: number;
  wins: number;
  distribution: Record<DistKey, number>;
};

// ─── Constants ───────────────────────────────────────────────────────────────

const MAX_GUESSES = 6;

const DEFAULT_STATS: Stats = {
  totalGames: 0,
  wins: 0,
  distribution: { '11': 0, '12-15': 0, '16-20': 0, '21-30': 0, '31-40': 0, '41-50': 0, '50+': 0 },
};

const TEAM_COLORS: Record<string, { primary: string }> = {
  'Fenerbahçe':         { primary: '#FFDD00' },
  'Beşiktaş':           { primary: '#1a1a1a' },
  'Galatasaray':        { primary: '#E8211B' },
  'Trabzonspor':        { primary: '#8B1C2E' },
  'Bursaspor':          { primary: '#00862A' },
  'Başakşehir':         { primary: '#E8211B' },
  'Liverpool':          { primary: '#C8102E' },
  'Man City':           { primary: '#6CABDD' },
  'Chelsea':            { primary: '#034694' },
  'Arsenal':            { primary: '#EF0107' },
  'Manchester United':  { primary: '#DA291C' },
  'Tottenham':          { primary: '#132257' },
  'Newcastle':          { primary: '#241F20' },
  'Real Madrid':        { primary: '#FEBE10' },
  'Barcelona':          { primary: '#A50044' },
  'Atletico Madrid':    { primary: '#CB3524' },
  'Sevilla':            { primary: '#C8102E' },
  'Bayern Munich':      { primary: '#DC052D' },
  'Borussia Dortmund':  { primary: '#FDE100' },
  'Juventus':           { primary: '#000000' },
  'AC Milan':           { primary: '#FB090B' },
  'Inter Milan':        { primary: '#010E80' },
  'PSG':                { primary: '#003366' },
};

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'Ğ', 'Ü'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ş', 'İ'],
  ['⌫', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Ö', 'Ç', '↵'],
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function stripSpaces(s: string) {
  return s.replace(/\s/g, '');
}

// Apostrofu ve boşlukları çıkar — tahmin uzunluğu ve evaluasyon için
function stripForGuess(s: string) {
  return s.replace(/[\s']/g, '');
}

// Yabancı dil aksanlarını soy (SUÁREZ→SUAREZ, İ→I), Türkçe karakterleri koru (Ş,Ç,Ğ,Ü,Ö)
function normalizeChar(ch: string): string {
  if (ch === 'İ') return 'I';
  // NFD: birleşik işaretleri ayır, sonra aksan işaretlerini sil.
  // Cedilla (0327=Ş,Ç), diaeresis (0308=Ü,Ö), breve (0306=Ğ) KORUNUR.
  return ch.normalize('NFD')
    .replace(/[̀-̅̇̉-̨̦-ͯ]/g, '')
    .normalize('NFC');
}

function evaluateGuess(guess: string, answer: string): LetterResult[] {
  const g = [...stripForGuess(guess)].map(normalizeChar);
  const a = [...stripForGuess(answer)].map(normalizeChar);
  const result: LetterResult[] = Array(g.length).fill('absent');
  const remaining = [...a];

  g.forEach((ch, i) => {
    if (ch === a[i]) {
      result[i] = 'correct';
      remaining[i] = '';
    }
  });

  g.forEach((ch, i) => {
    if (result[i] === 'correct') return;
    const idx = remaining.indexOf(ch);
    if (idx !== -1) {
      result[i] = 'present';
      remaining[idx] = '';
    }
  });

  return result;
}

function buildDisplayMap(answer: string) {
  const out: ({ type: 'letter'; pos: number } | { type: 'space' } | { type: 'apostrophe' })[] = [];
  let pos = 0;
  for (const ch of answer) {
    if (ch === ' ') out.push({ type: 'space' });
    else if (ch === "'") out.push({ type: 'apostrophe' });
    else out.push({ type: 'letter', pos: pos++ });
  }
  return out;
}

function getKeyColors(
  guesses: string[],
  results: LetterResult[][]
): Record<string, LetterResult> {
  const map: Record<string, LetterResult> = {};
  guesses.forEach((guess, gi) => {
    const res = results[gi];
    if (!res) return;
    [...guess].forEach((ch, li) => {
      const key = normalizeChar(ch);
      const cur = map[key];
      const next = res[li];
      if (cur === 'correct') return;
      if (!cur || next === 'correct' || (next === 'present' && cur === 'absent')) {
        map[key] = next;
      }
    });
  });
  return map;
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getDistKey(total: number): DistKey {
  if (total <= 11) return '11';
  if (total <= 15) return '12-15';
  if (total <= 20) return '16-20';
  if (total <= 30) return '21-30';
  if (total <= 40) return '31-40';
  if (total <= 50) return '41-50';
  return '50+';
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function LetterDashes({ answer }: { answer: string }) {
  const words = answer.split(' ');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      {words.map((word, wi) => {
        const letters = [...word].filter((ch) => ch !== "'");
        return (
          <div key={wi} style={{ display: 'flex', flexDirection: 'row', gap: 2, alignItems: 'flex-end' }}>
            {letters.map((_, ci) => (
              <div key={ci} style={{ width: 6, height: 2.5, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 1 }} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function JerseySvg({
  number,
  fill,
  secondaryColor,
  size,
  showNumber = true,
}: {
  number: number;
  fill: string;
  secondaryColor?: string;
  size: 'sm' | 'lg';
  showNumber?: boolean;
}) {
  const [w, h] = size === 'lg' ? [80, 84] : [52, 55];
  const bodyPath = "M22,5 L11,9 L2,24 L2,35 L12,31 L13,52 L43,52 L44,31 L54,35 L54,24 L45,9 L34,5 Q28,15 22,5Z";
  const isLight = (c: string) => ['#ffffff','#FFFFFF','#FDE100','#FFDD00','#F7A014','#6CABDD','#D4AF37','#f28d3c'].includes(c);
  const numColor = isLight(fill) ? '#000000' : '#ffffff';
  const clipId = `jc-${number}-${size}`;
  const patternId = `jp-${number}-${size}`;

  return (
    <svg viewBox="0 0 56 58" width={w} height={h}>
      <defs>
        <clipPath id={clipId}>
          <path d={bodyPath} />
        </clipPath>
        {secondaryColor && (
          <pattern id={patternId} x="0" y="0" width="8" height="58" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="4" height="58" fill={fill} />
            <rect x="4" y="0" width="4" height="58" fill={secondaryColor} />
          </pattern>
        )}
      </defs>
      {secondaryColor ? (
        <>
          <rect x="0" y="0" width="56" height="58" fill={`url(#${patternId})`} clipPath={`url(#${clipId})`} />
          <path d={bodyPath} fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="0.9" strokeLinejoin="round" />
        </>
      ) : (
        <path
          d={bodyPath}
          fill={fill}
          stroke="rgba(0,0,0,0.18)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      )}
      <path
        d="M22,5 L11,9 L2,24 L2,31 L12,28 L13,38 L43,38 L44,28 L54,31 L54,24 L45,9 L34,5 Q28,15 22,5Z"
        fill="rgba(255,255,255,0.07)"
      />
      <path
        d="M22,5 Q28,16 34,5"
        fill="none"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {showNumber && (
        <>
          {secondaryColor && (
            <rect x="17" y="23" width="22" height="16" rx="3" fill={fill} opacity="0.85" clipPath={`url(#${clipId})`} />
          )}
          <text
            x="28"
            y="37"
            textAnchor="middle"
            fill={numColor}
            fontSize={size === 'lg' ? 17 : 16}
            fontWeight="900"
            fontFamily="system-ui,-apple-system,sans-serif"
            opacity="0.95"
          >
            {number}
          </text>
        </>
      )}
    </svg>
  );
}

function Jersey({
  number,
  color,
  secondaryColor,
  status,
  isActive,
  onClick,
  showNumber,
}: {
  number: number;
  color: string;
  secondaryColor?: string;
  status: 'pending' | 'solved' | 'failed';
  isActive: boolean;
  onClick: () => void;
  showNumber?: boolean;
}) {
  const fill = status === 'failed' ? '#374151' : color;
  const fillSecondary = status === 'failed' ? undefined : secondaryColor;
  const ringClass = isActive
    ? 'ring-2 ring-white ring-offset-1 ring-offset-transparent scale-110'
    : status === 'failed'
    ? 'ring-1 ring-slate-600/50'
    : '';
  const shadowStyle = isActive
    ? { filter: 'drop-shadow(0 0 7px rgba(255,255,255,0.65))' }
    : { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.55))' };

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-0.5 rounded-xl p-0.5 transition-all active:scale-95 ${ringClass}`}
      aria-label={`Oyuncu #${number}`}
      style={shadowStyle}
    >
      <JerseySvg number={number} fill={fill} secondaryColor={fillSecondary} size="sm" showNumber={showNumber} />
    </button>
  );
}

type TileState = 'correct' | 'present' | 'absent' | 'active' | 'empty';

const TILE_STYLES: Record<TileState, React.CSSProperties> = {
  correct: { backgroundColor: '#16a34a', borderColor: '#16a34a', color: 'white' },
  present: { backgroundColor: '#d97706', borderColor: '#d97706', color: 'white' },
  absent:  { backgroundColor: '#374151', borderColor: '#374151', color: 'white' },
  active:  { backgroundColor: '#0f172a', borderColor: '#94a3b8', color: 'white' },
  empty:   { backgroundColor: '#0f172a', borderColor: '#334155', color: 'transparent' },
};

function LetterTile({ letter, state, size = 'md' }: { letter: string; state: TileState; size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 28 : 36;
  return (
    <div
      style={{
        width: dim, height: dim,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 900, fontSize: size === 'sm' ? 11 : 13,
        border: '2px solid', borderRadius: 4,
        transition: 'all 0.2s',
        ...TILE_STYLES[state],
      }}
    >
      {letter}
    </div>
  );
}

function GuessRow({
  guess,
  answer,
  result,
  isCurrent,
  tileSize,
}: {
  guess: string;
  answer: string;
  result: LetterResult[] | null;
  isCurrent: boolean;
  tileSize?: 'sm' | 'md';
}) {
  const displayMap = buildDisplayMap(answer);
  const dim = tileSize === 'sm' ? 28 : 36;
  return (
    <div className="flex items-center gap-1 justify-center">
      {displayMap.map((cell, i) => {
        if (cell.type === 'space') {
          return <div key={i} className="w-2" />;
        }
        if (cell.type === 'apostrophe') {
          return (
            <div
              key={i}
              style={{
                width: dim * 0.5, height: dim,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 900, fontSize: tileSize === 'sm' ? 11 : 13,
                color: '#94a3b8',
              }}
            >
              &apos;
            </div>
          );
        }
        const pos = cell.pos;
        const letter = guess[pos] || '';
        let state: TileState;
        if (result) {
          state = result[pos] as TileState;
        } else if (isCurrent) {
          state = letter ? 'active' : 'empty';
        } else {
          state = 'empty';
        }
        return <LetterTile key={i} letter={letter} state={state} size={tileSize} />;
      })}
    </div>
  );
}

function KeyboardKey({
  label,
  color,
  onPress,
}: {
  label: string;
  color?: LetterResult;
  onPress: (k: string) => void;
}) {
  const isWide = label === '⌫' || label === '↵';
  const keyStyle: React.CSSProperties =
    color === 'correct' ? { backgroundColor: '#16a34a', color: 'white' }
    : color === 'present' ? { backgroundColor: '#d97706', color: 'white' }
    : color === 'absent'  ? { backgroundColor: '#374151', color: '#9ca3af' }
    : { backgroundColor: '#475569', color: 'white' };

  return (
    <button
      onPointerDown={(e) => { e.preventDefault(); onPress(label); }}
      className={`${isWide ? 'px-2 min-w-[40px]' : 'w-8'} h-10 rounded-lg font-bold text-xs flex items-center justify-center transition-all active:scale-90 select-none touch-manipulation`}
      style={keyStyle}
    >
      {label}
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function KadroBulClient({ difficulty }: { difficulty: 'kolay' | 'zor' }) {
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [matches, setMatches] = useState<MatchData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [view, setView] = useState<'intro' | 'pitch' | 'guessing' | 'result'>('intro');
  const [playerStates, setPlayerStates] = useState<PlayerState[]>([]);
  const [activePlayerIdx, setActivePlayerIdx] = useState<number | null>(null);
  const [input, setInput] = useState('');
  const [shake, setShake] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [stats, setStats] = useState<Stats>({ ...DEFAULT_STATS, distribution: { ...DEFAULT_STATS.distribution } });
  const [gameRecorded, setGameRecorded] = useState(false);
  const [windowDimension, setWindowDimension] = useState({ width: 1024, height: 768 });

  const sessionKey = (activeDate: string) => `kadro_bul_${difficulty}_session_${activeDate}`;
  const statsKey = `kadro_bul_${difficulty}_stats_v1`;

  // Load questions & stats
  useEffect(() => {
    setMounted(true);
    setWindowDimension({ width: window.innerWidth, height: window.innerHeight });

    const all = (difficulty === 'kolay' ? questionsKolayRaw : questionsZorRaw) as unknown as MatchData[];
    const today = todayStr();
    const available = all.filter((m) => m.activeDate <= today);
    setMatches(available);

    const savedStats = safeGetItem(`kadro_bul_${difficulty}_stats_v1`);
    if (savedStats) setStats(JSON.parse(savedStats));

    if (available.length > 0) {
      // Arşiv sayfalarından ?soru=ID ile gelinirse o soru açılır
      const wanted = Number(new URLSearchParams(window.location.search).get('soru'));
      const found = available.findIndex((m) => m.id === wanted);
      const idx = found >= 0 ? found : available.length - 1;
      setCurrentIndex(idx);
      loadMatchInner(idx, available);
    }
    setLoaded(true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [difficulty]);

  function initPlayerStates(match: MatchData): PlayerState[] {
    return match.players.map(() => ({ guesses: [], results: [], status: 'pending' }));
  }

  function loadMatchInner(idx: number, matchList: MatchData[]) {
    const match = matchList[idx];
    setCurrentIndex(idx);
    setView('intro');
    setActivePlayerIdx(null);
    setInput('');
    setGameRecorded(false);

    const saved = safeGetItem(`kadro_bul_${difficulty}_session_${match.activeDate}`);
    if (saved) {
      const data = JSON.parse(saved);
      setPlayerStates(data.playerStates);
      setGameRecorded(data.gameRecorded ?? false);
      setView('pitch');
    } else {
      setPlayerStates(initPlayerStates(match));
    }
  }

  function loadMatch(idx: number) {
    loadMatchInner(idx, matches);
  }

  const currentMatch = matches[currentIndex];

  const isAllDone =
    playerStates.length > 0 &&
    playerStates.every((ps) => ps.status !== 'pending');

  const isWin = isAllDone && playerStates.every((ps) => ps.status === 'solved');
  const solvedCount = playerStates.filter((ps) => ps.status === 'solved').length;
  const totalGuesses = playerStates.reduce((sum, ps) => sum + ps.guesses.length, 0);

  // Record stats once when game ends
  useEffect(() => {
    if (!isAllDone || gameRecorded || !currentMatch || playerStates.length === 0) return;

    const win = playerStates.every((ps) => ps.status === 'solved');
    const total = playerStates.reduce((sum, ps) => sum + ps.guesses.length, 0);

    const savedStats = safeGetItem(statsKey);
    const newStats: Stats = savedStats
      ? JSON.parse(savedStats)
      : { ...DEFAULT_STATS, distribution: { ...DEFAULT_STATS.distribution } };

    newStats.totalGames += 1;
    if (win) {
      newStats.wins += 1;
      newStats.distribution[getDistKey(total)] += 1;
    }

    safeSetItem(statsKey, JSON.stringify(newStats));
    setStats(newStats);
    setGameRecorded(true);

    safeSetItem(
      sessionKey(currentMatch.activeDate),
      JSON.stringify({ playerStates, gameRecorded: true })
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAllDone, gameRecorded]);

  // Persist session state
  useEffect(() => {
    if (!currentMatch || playerStates.length === 0 || view === 'intro') return;
    safeSetItem(
      sessionKey(currentMatch.activeDate),
      JSON.stringify({ playerStates, gameRecorded })
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerStates, currentMatch, view, gameRecorded]);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (activePlayerIdx === null || !currentMatch) return;
      const ps = playerStates[activePlayerIdx];
      if (ps.status !== 'pending') return;

      const answer = stripForGuess(currentMatch.players[activePlayerIdx].answer);

      if (key === '⌫') {
        setInput((prev) => prev.slice(0, -1));
        return;
      }

      if (key === '↵') {
        if (input.length !== answer.length) {
          setShake(true);
          setTimeout(() => setShake(false), 500);
          return;
        }

        const result = evaluateGuess(input, answer);
        const newGuesses = [...ps.guesses, input];
        const newResults = [...ps.results, result];
        const solved = result.every((r) => r === 'correct');
        const failed = !solved && newGuesses.length >= MAX_GUESSES;

        const newState: PlayerState = {
          guesses: newGuesses,
          results: newResults,
          status: solved ? 'solved' : failed ? 'failed' : 'pending',
        };

        const newPlayerStates = [...playerStates];
        newPlayerStates[activePlayerIdx] = newState;
        setPlayerStates(newPlayerStates);
        setInput('');

        if (solved || failed) {
          setTimeout(() => {
            setView('pitch');
            setActivePlayerIdx(null);
          }, 800);
        }
        return;
      }

      if (input.length < answer.length) {
        setInput((prev) => prev + key);
      }
    },
    [activePlayerIdx, currentMatch, playerStates, input]  // eslint-disable-line
  );

  // Physical keyboard support
  useEffect(() => {
    if (view !== 'guessing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Backspace') { handleKeyPress('⌫'); return; }
      if (e.key === 'Enter') { handleKeyPress('↵'); return; }
      const ch = e.key.toUpperCase();
      if (/^[A-ZÇŞİĞÜÖ]$/.test(ch)) handleKeyPress(ch);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [view, handleKeyPress]);

  function handleSelectPlayer(idx: number) {
    const ps = playerStates[idx];
    if (ps.status !== 'pending') return;
    setActivePlayerIdx(idx);
    setInput('');
    setView('guessing');
  }

  function handleGiveUp() {
    if (activePlayerIdx === null) return;
    const newPlayerStates = [...playerStates];
    newPlayerStates[activePlayerIdx] = {
      ...playerStates[activePlayerIdx],
      status: 'failed',
    };
    setPlayerStates(newPlayerStates);
    setView('pitch');
    setActivePlayerIdx(null);
    setInput('');
  }

  function shareScore() {
    if (!currentMatch) return;
    const emojiRows = playerStates.map((ps) => {
      if (ps.status === 'failed') return '⬛';
      const g = ps.guesses.length;
      if (g <= 2) return '🟩';
      if (g <= 4) return '🟨';
      return '🟧';
    });

    const text = [
      `⚽ Futbol Trivia — Kadro Bul #${currentMatch.id} · ${currentMatch.activeDate.split('-').reverse().join('.')}`,
      ``,
      `${currentMatch.homeTeam} ${currentMatch.homeScore}–${currentMatch.awayScore} ${currentMatch.awayTeam}`,
      `${currentMatch.league} · ${currentMatch.season}`,
      ``,
      emojiRows.join(''),
      isWin ? `✅ ${solvedCount}/11 · ${totalGuesses} toplam tahmin` : `❌ ${solvedCount}/11 oyuncu bulundu`,
      ``,
      `futboltrivia.com.tr/kadro-bul`,
    ].join('\n');

    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  }

  // ─── Pitch layout ──────────────────────────────────────────────────────────

  function buildPitchRows(match: MatchData): PlayerData[][] {
    const rows: PlayerData[][] = [];
    let offset = 0;
    for (const count of match.formation) {
      rows.push(match.players.slice(offset, offset + count));
      offset += count;
    }
    return rows.reverse();
  }

  function playerIndexInMatch(player: PlayerData, match: MatchData) {
    return match.players.findIndex((p) => p.number === player.number);
  }

  // ─── Render ───────────────────────────────────────────────────────────────

  if (!mounted) return <GameLoading title="Kadro Bul" description="Gerçek bir maçın 11 futbolcusunu forma numaralarından bul; her oyuncu için 6 tahmin hakkın var." label="Yükleniyor…" />;

  if (!currentMatch) {
    if (!loaded) {
      return <GameLoading title="Kadro Bul" description="Gerçek bir maçın 11 futbolcusunu forma numaralarından bul; her oyuncu için 6 tahmin hakkın var." label="Yükleniyor…" />;
    }
    return (
      <div className="max-w-md mx-auto h-screen flex flex-col items-center justify-center p-4 text-white bg-slate-950 text-center">
          <>
            <p className="text-slate-400 text-sm mb-4">Henüz oynanacak bir maç yok.</p>
            <Link href="/kadro-bul" className="text-red-500 font-bold text-sm hover:underline">← Geri dön</Link>
          </>
      </div>
    );
  }

  // ── Result screen ──────────────────────────────────────────────────────────
  if (view === 'result') {
    const winPercentage = stats.totalGames > 0 ? Math.round((stats.wins / stats.totalGames) * 100) : 0;
    const maxDist = Math.max(...Object.values(stats.distribution), 1);
    const myDistKey = isWin ? getDistKey(totalGuesses) : null;

    return (
      <div className="max-w-md mx-auto min-h-screen flex flex-col game-container text-white bg-slate-950 font-sans relative overflow-x-hidden">
        {isWin && (
          <Confetti
            width={windowDimension.width}
            height={windowDimension.height}
            recycle={false}
            numberOfPieces={400}
            style={{ zIndex: 150 }}
          />
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setView('pitch')}
            className="text-slate-400 font-semibold text-sm hover:text-white transition-colors py-2 pr-3 -ml-1"
          >
            ← Sahaya Dön
          </button>
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-bold text-base">Kadro Bul</span>
            <span className="text-slate-600 text-xs">#{currentMatch.id}</span>
          </div>
          <div className="w-16" />
        </div>

        {/* Result card */}
        <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 shadow-2xl">

          {/* Win/loss header */}
          <div className="text-center mb-6">
            <p className="text-5xl mb-2">{isWin ? '🏆' : '😔'}</p>
            <p className="font-bold text-xl mb-1" style={{ color: isWin ? '#22c55e' : '#ef4444' }}>
              {isWin ? 'Tebrikler!' : 'Maalesef!'}
            </p>
            <p className="text-slate-400 text-sm">
              {currentMatch.homeTeam} {currentMatch.homeScore}–{currentMatch.awayScore} {currentMatch.awayTeam}
              {currentMatch.penaltyNote && <span className="text-slate-500"> ({currentMatch.penaltyNote})</span>}
            </p>
            <p className="text-slate-600 text-xs mt-0.5">
              {currentMatch.matchDate} · {currentMatch.league}
            </p>
            {!isWin && (
              <p className="text-slate-500 text-xs mt-2">{solvedCount}/11 oyuncu bulundu</p>
            )}
            {isWin && (
              <p className="text-green-500 text-xs mt-2 font-semibold">{totalGuesses} toplam tahmin ile tamamlandı</p>
            )}
          </div>

          {/* Stats row */}
          <div className="flex justify-between mb-6 border-b border-slate-800 pb-6">
            <div className="flex-1 text-center">
              <div className="text-2xl font-bold">{stats.totalGames}</div>
              <div className="text-[8px] text-slate-500 font-semibold mt-1 leading-tight">Oynanan oyun</div>
            </div>
            <div className="flex-1 text-center" style={{ borderLeft: '1px solid #1e293b', borderRight: '1px solid #1e293b' }}>
              <div className="text-2xl font-bold text-green-500">{winPercentage}%</div>
              <div className="text-[8px] text-slate-500 font-semibold mt-1 leading-tight">Kazanma yüzdesi</div>
            </div>
            <div className="flex-1 text-center">
              <div className="text-2xl font-bold text-sky-500">{stats.wins}</div>
              <div className="text-[8px] text-slate-500 font-semibold mt-1 leading-tight">Toplam galibiyet</div>
            </div>
          </div>

          {/* Distribution */}
          <p className="text-[10px] font-bold text-slate-500 mb-3 tracking-wider">TOPLAM TAHMİN DAĞILIMI</p>
          <div className="space-y-1.5 mb-6">
            {DIST_KEYS.map((key) => (
              <div key={key} className="flex items-center gap-3">
                <span className="text-[10px] font-bold shrink-0 text-slate-500" style={{ width: 36, textAlign: 'left' }}>{key}</span>
                <div className="flex-grow rounded overflow-hidden" style={{ backgroundColor: 'rgba(15,23,42,0.5)', height: 20 }}>
                  <div
                    className="h-full flex items-center px-2 transition-all duration-1000"
                    style={{
                      width: `${(stats.distribution[key] / maxDist) * 100 || 5}%`,
                      backgroundColor: myDistKey === key ? '#dc2626' : '#334155',
                    }}
                  >
                    <span style={{ fontSize: 9, fontWeight: 700, color: 'white' }}>{stats.distribution[key]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <button
            onClick={shareScore}
            className="w-full bg-white text-black py-3 rounded-2xl font-bold text-sm active:scale-95 transition-all mb-2"
          >
            {copySuccess ? 'Kopyalandı!' : 'Skoru Paylaş'}
          </button>
          <button
            onClick={() => setView('pitch')}
            className="w-full bg-slate-800 text-white py-3 rounded-xl text-xs font-semibold hover:bg-slate-700 transition-colors"
          >
            Sahayı Gör
          </button>
        </div>
        <CrossPromo />
      </div>
    );
  }

  // ── Intro ──────────────────────────────────────────────────────────────────
  if (view === 'intro') {
    return (
      <div className="max-w-md mx-auto min-h-screen flex flex-col game-container text-white bg-slate-950 font-sans">
        <div className="w-full flex justify-between items-center mb-6">
          <Link href="/kadro-bul" className="text-slate-400 font-semibold text-sm hover:text-white transition-colors py-2 pr-3 -ml-1">← Geri dön</Link>
          <div className="flex items-center gap-3">
            <button
              onClick={() => loadMatch(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold"
            >‹</button>
            <span className="font-bebas text-2xl text-red-600 leading-none">#{currentMatch.id}</span>
            <button
              onClick={() => loadMatch(currentIndex + 1)}
              disabled={currentIndex === matches.length - 1}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold"
            >›</button>
          </div>
          <div className="w-10" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <h1 className="text-4xl font-bold text-white tracking-tight">Kadro Bul</h1>
          <p className="text-slate-400 text-sm text-center max-w-xs leading-relaxed">
            Maçta oynayan 11 futbolcuyu bul. Her oyuncu için 6 tahmin hakkın var.
            {difficulty === 'zor' && ' Daha zorlu maçlar içerir.'}
          </p>

          <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <div className="text-center mb-5">
              <p className="text-xs font-bold text-slate-500 tracking-widest uppercase mb-1">{currentMatch.league}</p>
              <p className="text-xs text-slate-600">{currentMatch.season} · {currentMatch.matchDate}</p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 text-right">
                <p className="font-bold text-white text-lg leading-tight">{currentMatch.homeTeam}</p>
                <p className="text-xs text-slate-500 mt-0.5">Ev sahibi</p>
              </div>

              <div className="shrink-0 bg-slate-950 border border-slate-800 rounded-2xl px-5 py-3 text-center">
                <span className="font-bebas text-3xl text-white tracking-wider leading-none">
                  {currentMatch.homeScore}–{currentMatch.awayScore}
                </span>
                {currentMatch.penaltyNote && (
                  <p className="text-[10px] text-slate-500 leading-none mt-1">{currentMatch.penaltyNote}</p>
                )}
              </div>

              <div className="flex-1 text-left">
                <p className="font-bold text-white text-lg leading-tight">{currentMatch.awayTeam}</p>
                <p className="text-xs text-slate-500 mt-0.5">Deplasman</p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800 text-center">
              <p className="text-xs text-slate-500">
                <span className="text-slate-300 font-semibold">{currentMatch.targetTeam}</span> kadrosunu bul
              </p>
            </div>
          </div>

          <button
            onClick={() => setView('pitch')}
            className="w-full bg-red-600 hover:bg-red-500 active:scale-95 text-white font-bold py-4 rounded-2xl text-base transition-all"
          >
            Kadroyu Bul
          </button>
        </div>
      </div>
    );
  }

  // ── Guessing (Wordle for one player) ────────────────────────────────────────
  if (view === 'guessing' && activePlayerIdx !== null) {
    const ps = playerStates[activePlayerIdx];
    const player = currentMatch.players[activePlayerIdx];
    const answer = stripForGuess(player.answer);
    const keyColors = getKeyColors(ps.guesses, ps.results);
    const currentGuessIdx = ps.guesses.length;
    const guessingTeamColors = TEAM_COLORS[currentMatch.targetTeam] ?? { primary: currentMatch.teamColor };

    return (
      <div className="max-w-md mx-auto min-h-screen flex flex-col game-container text-white bg-slate-950 font-sans">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => { setView('pitch'); setInput(''); setActivePlayerIdx(null); }}
            className="text-slate-400 font-semibold text-sm hover:text-white transition-colors py-2 pr-3 -ml-1"
          >
            ← Sahaya Dön
          </button>
          <div className="flex flex-col items-center">
            <p className="text-xs text-slate-500 tracking-wide">{currentMatch.homeTeam} vs {currentMatch.awayTeam}</p>
            <p className="text-[11px] text-slate-600">{currentMatch.league} · {currentMatch.season}</p>
          </div>
          <button
            onClick={handleGiveUp}
            className="text-slate-500 hover:text-red-400 text-sm font-semibold transition-colors py-2 pl-3 -mr-1"
          >
            Pes Et
          </button>
        </div>

        <div className="flex justify-center mb-5">
          <div className="flex flex-col items-center gap-1">
            <div style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.65))' }}>
              <JerseySvg
                number={player.number}
                fill={guessingTeamColors.primary}
                secondaryColor={currentMatch.teamColorSecondary}
                size="lg"
                showNumber
              />
            </div>
            <p className="text-xs text-slate-500 font-semibold">
              {currentGuessIdx}/{MAX_GUESSES} tahmin · {answer.length} harf
            </p>
          </div>
        </div>

        <div className={`flex flex-col gap-1.5 mb-6 transition-all ${shake ? 'animate-[wiggle_0.4s_ease]' : ''}`}>
          {Array.from({ length: MAX_GUESSES }).map((_, gi) => {
            const isPast = gi < ps.guesses.length;
            const isCurrent = gi === ps.guesses.length && ps.status === 'pending';
            const guess = isPast ? ps.guesses[gi] : isCurrent ? input : '';
            const result = isPast ? ps.results[gi] : null;
            return (
              <GuessRow
                key={gi}
                guess={guess}
                answer={player.answer}
                result={result}
                isCurrent={isCurrent}
              />
            );
          })}
        </div>

        {ps.status !== 'pending' && (
          <div
            className="text-center py-2 mb-4 rounded-xl font-bold text-sm"
            style={ps.status === 'solved'
              ? { backgroundColor: 'rgba(22,163,74,0.2)', color: '#4ade80' }
              : { backgroundColor: 'rgba(51,65,85,0.5)', color: '#94a3b8' }}
          >
            {ps.status === 'solved' ? `🎉 ${player.answer}` : `Cevap: ${player.answer}`}
          </div>
        )}

        <div className="mt-auto space-y-1.5">
          {KEYBOARD_ROWS.map((row, ri) => (
            <div key={ri} className="flex justify-center gap-1">
              {row.map((key) => (
                <KeyboardKey
                  key={key}
                  label={key}
                  color={keyColors[normalizeChar(key)]}
                  onPress={handleKeyPress}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── Pitch view ─────────────────────────────────────────────────────────────
  const pitchRows = buildPitchRows(currentMatch);
  const teamColors = TEAM_COLORS[currentMatch.targetTeam] ?? { primary: currentMatch.teamColor };

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col game-container text-white bg-slate-950 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => setView('intro')}
          className="text-slate-400 font-semibold text-sm hover:text-white transition-colors py-2 pr-3 -ml-1"
        >
          ← Geri dön
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => loadMatch(currentIndex - 1)}
            disabled={currentIndex === 0}
            className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold"
          >‹</button>
          <h1 className="flex flex-col items-center gap-0.5">
            <span className="text-base font-bold text-red-500 leading-none">Kadro Bul</span>
            <span className="text-slate-500 font-normal text-xs leading-none">#{currentMatch.id}</span>
          </h1>
          <button
            onClick={() => loadMatch(currentIndex + 1)}
            disabled={currentIndex === matches.length - 1}
            className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 disabled:opacity-20 disabled:cursor-not-allowed transition-all text-lg font-bold"
          >›</button>
        </div>
        <div className="text-xs text-slate-500 font-semibold">{solvedCount}/11</div>
      </div>

      {/* Match info strip + date */}
      <div className="flex flex-col items-center mb-3 gap-0.5">
        <div className="flex items-center justify-center gap-3 w-full bg-slate-900/50 border border-slate-800/50 rounded-xl px-4 py-2">
          <span className="text-sm font-bold text-white">{currentMatch.homeTeam}</span>
          <div className="shrink-0 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-0.5">
            <span className="font-bebas text-lg text-white tracking-wide leading-none">
              {currentMatch.homeScore}–{currentMatch.awayScore}
            </span>
          </div>
          <span className="text-sm font-bold text-white">{currentMatch.awayTeam}</span>
        </div>
        <p className="text-[11px] text-slate-600">
          {currentMatch.matchDate} · {currentMatch.league}
          {currentMatch.penaltyNote && <span> · {currentMatch.penaltyNote}</span>}
        </p>
      </div>

      {/* Pitch */}
      <div
        className="relative w-full flex-1 rounded-2xl overflow-hidden mb-3"
        style={{
          background: 'repeating-linear-gradient(180deg, #1b6229 0px, #1b6229 24px, #1d6e2e 24px, #1d6e2e 48px)',
          minHeight: 400,
          maxHeight: 580,
          boxShadow: 'inset 0 0 40px rgba(0,0,0,0.35)',
        }}
      >
        {/* Pitch markings */}
        <div
          className="absolute pointer-events-none"
          style={{ inset: 7, border: '1.5px solid rgba(255,255,255,0.22)', borderRadius: 4 }}
        >
          <div className="absolute left-0 right-0" style={{ top: '50%', height: '1.5px', background: 'rgba(255,255,255,0.22)' }} />
          <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 76, height: 76, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.22)' }} />
          <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.4)' }} />
          <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 0, width: '56%', height: '20%', borderBottom: '1.5px solid rgba(255,255,255,0.22)', borderLeft: '1.5px solid rgba(255,255,255,0.22)', borderRight: '1.5px solid rgba(255,255,255,0.22)' }} />
          <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 0, width: '28%', height: '9%', borderBottom: '1.5px solid rgba(255,255,255,0.18)', borderLeft: '1.5px solid rgba(255,255,255,0.18)', borderRight: '1.5px solid rgba(255,255,255,0.18)' }} />
          <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: 0, width: '56%', height: '20%', borderTop: '1.5px solid rgba(255,255,255,0.22)', borderLeft: '1.5px solid rgba(255,255,255,0.22)', borderRight: '1.5px solid rgba(255,255,255,0.22)' }} />
          <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: 0, width: '28%', height: '9%', borderTop: '1.5px solid rgba(255,255,255,0.18)', borderLeft: '1.5px solid rgba(255,255,255,0.18)', borderRight: '1.5px solid rgba(255,255,255,0.18)' }} />
          <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: '13%', marginBottom: -2, width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.32)' }} />
          <div className="absolute top-0 left-0" style={{ width: 14, height: 14, borderRight: '1.5px solid rgba(255,255,255,0.16)', borderBottom: '1.5px solid rgba(255,255,255,0.16)', borderBottomRightRadius: '100%' }} />
          <div className="absolute top-0 right-0" style={{ width: 14, height: 14, borderLeft: '1.5px solid rgba(255,255,255,0.16)', borderBottom: '1.5px solid rgba(255,255,255,0.16)', borderBottomLeftRadius: '100%' }} />
          <div className="absolute bottom-0 left-0" style={{ width: 14, height: 14, borderRight: '1.5px solid rgba(255,255,255,0.16)', borderTop: '1.5px solid rgba(255,255,255,0.16)', borderTopRightRadius: '100%' }} />
          <div className="absolute bottom-0 right-0" style={{ width: 14, height: 14, borderLeft: '1.5px solid rgba(255,255,255,0.16)', borderTop: '1.5px solid rgba(255,255,255,0.16)', borderTopLeftRadius: '100%' }} />
        </div>

        {/* Players on pitch */}
        <div className="absolute inset-0 flex flex-col py-5 px-2" style={{ zIndex: 10, justifyContent: 'space-around' }}>
          {pitchRows.map((row, ri) => (
            <div key={ri} className="flex w-full items-center" style={{ justifyContent: 'space-around' }}>
              {row.map((player) => {
                const idx = playerIndexInMatch(player, currentMatch);
                const ps = playerStates[idx];
                if (!ps) return null;
                return (
                  <div key={player.number} className="flex flex-col items-center gap-0.5">
                    <Jersey
                      number={player.number}
                      color={teamColors.primary}
                      secondaryColor={currentMatch.teamColorSecondary}
                      status={ps.status}
                      isActive={activePlayerIdx === idx}
                      onClick={() => ps.status === 'pending' ? handleSelectPlayer(idx) : undefined}
                      showNumber
                    />
                    <div className="flex flex-row items-center justify-center gap-1" style={{ minWidth: 46 }}>
                      <div className="flex flex-col items-center flex-1">
                        {ps.status === 'solved' ? (
                          <span className="leading-none text-center" style={{ fontSize: 10, color: '#ffffff', fontWeight: 700 }}>{player.answer}</span>
                        ) : ps.status === 'failed' ? (
                          <span className="leading-none text-center" style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>{player.answer}</span>
                        ) : (
                          <LetterDashes answer={player.answer} />
                        )}
                      </div>
                      {ps.guesses.length > 0 && (
                        <div style={{
                          minWidth: 14, height: 14, backgroundColor: '#000000',
                          borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 2px',
                        }}>
                          <span style={{ fontSize: 8, fontWeight: 900, color: '#ffffff' }}>
                            {ps.guesses.length}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      {isAllDone ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-center">
          <p className="font-bold text-white mb-1">
            {isWin ? '🏆 Kadroyu tamamladın!' : `${solvedCount}/11 oyuncu bulundu`}
          </p>
          <p className="text-slate-500 text-xs mb-3">
            {currentMatch.targetTeam} · {currentMatch.league} {currentMatch.season}
          </p>
          <button
            onClick={() => setView('result')}
            className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-xl font-bold text-sm active:scale-95 transition-all"
          >
            Sonuçları Gör
          </button>
        </div>
      ) : (
        <p className="text-center text-slate-600 text-xs pb-1">Tahmin yapmak için bir formaya dokun.</p>
      )}
    </div>
  );
}
