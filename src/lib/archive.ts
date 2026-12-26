import { ARCHIVE, type ArchiveEntry } from '@/content/arsiv';
import kolay from '@/data/questions-kadro-bul-kolay.json';
import zor from '@/data/questions-kadro-bul-zor.json';

export function archiveMatch(entry: ArchiveEntry) {
  const match = (entry.level === 'kolay' ? kolay : zor).find((q) => q.id === entry.questionId);
  // Yanlış numara sessizce boş sayfa üretmesin: derleme dursun
  if (!match) throw new Error(`Arşiv sorusu bulunamadı: ${entry.slug}`);
  return match;
}

export { ARCHIVE };
