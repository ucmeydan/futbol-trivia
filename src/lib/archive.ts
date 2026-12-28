import { ARCHIVE, type ArchiveEntry } from '@/content/arsiv';
import kolay from '@/data/questions-kadro-bul-kolay.json';
import zor from '@/data/questions-kadro-bul-zor.json';

export function archiveMatch(entry: ArchiveEntry) {
  const match = (entry.level === 'kolay' ? kolay : zor).find((q) => q.id === entry.questionId);
  // Yanlış numara sessizce boş sayfa üretmesin: derleme dursun
  if (!match) throw new Error(`Arşiv sorusu bulunamadı: ${entry.slug}`);
  return match;
}

export type ArchiveCategory = 'avrupa' | 'milli' | 'yerli';

export function archiveCategory(entry: ArchiveEntry): ArchiveCategory {
  const m = archiveMatch(entry);
  if (m.homeTeam === 'Türkiye' || m.awayTeam === 'Türkiye') return 'milli';
  return ['Süper Lig', 'Süper Kupa', 'Türkiye Kupası Finali'].includes(m.league) && entry.slug !== 'real-madrid-galatasaray-2000-super-kupa'
    ? 'yerli'
    : 'avrupa';
}

// Aynı maçın rakip kadrosu da sorulduysa (ve yayınlandıysa) onu döndürür
export function rivalQuestion(entry: ArchiveEntry) {
  const m = archiveMatch(entry);
  const level = entry.level === 'kolay' ? ('zor' as const) : ('kolay' as const);
  const today = new Date().toISOString().slice(0, 10);
  const q = (level === 'kolay' ? kolay : zor).find(
    (x) => x.matchDate === m.matchDate && x.homeTeam === m.homeTeam && x.targetTeam !== m.targetTeam && x.activeDate <= today,
  );
  return q ? { level, id: q.id, team: q.targetTeam } : null;
}

export { ARCHIVE };
