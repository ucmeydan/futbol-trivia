// Derleme anındaki tarihten ÖNCEKİ sorular. Bugünün ve ileri tarihlerin
// soruları sayfaya basılmaz; cevaplar hiçbir zaman döndürülmez.
export function pastQuestions<T extends { activeDate: string }>(questions: T[], count = 3): T[] {
  const today = new Date().toISOString().slice(0, 10);
  return questions
    .filter((q) => q.activeDate < today)
    .sort((a, b) => b.activeDate.localeCompare(a.activeDate))
    .slice(0, count);
}

export function trDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}
