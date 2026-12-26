// Arşiv sayfaları. Her metin elle yazılır ve "sources" altındaki kaynaklardan
// doğrulanır. Kadro, ilgili Kadro Bul sorusundan okunur.
export interface ArchiveEntry {
  slug: string;
  level: 'kolay' | 'zor';
  questionId: number;
  title: string;
  description: string;
  paragraphs: string[];
  sources: { label: string; url: string }[];
}

export const ARCHIVE: ArchiveEntry[] = [
  {
    slug: 'galatasaray-arsenal-2000-uefa-kupasi-finali',
    level: 'zor',
    questionId: 25,
    title: 'Galatasaray - Arsenal: 2000 UEFA Kupası finali',
    description: '2000 UEFA Kupası finalinin hikâyesi: Kopenhag, penaltılar ve Arsenal ilk 11 bulmacası.',
    paragraphs: [
      "17 Mayıs 2000'de Kopenhag'daki Parken Stadyumu'nda oynanan finalde 120 dakika golsüz geçti. Galatasaray kupayı penaltılarda 4-1 kazandı ve Türk futbolu Avrupa'daki ilk büyük kulüp kupasına kavuştu.",
      "Uzatmalarda Gheorghe Hagi, Tony Adams'a vurduğu gerekçesiyle kırmızı kart gördü. On kişi kalan Galatasaray'da kaleci Taffarel, Thierry Henry'nin yakın mesafeden kafa vuruşunu çıkararak takımını oyunda tuttu ve maçın adamı seçildi.",
      "Galatasaray kullandığı dört penaltının dördünü de gole çevirdi. Arsenal'de yalnızca Ray Parlour golü bulabildi; Davor Šuker ile Patrick Vieira'nın vuruşları ağlara gitmedi. Kupayı getiren son penaltı Popescu'dan geldi.",
    ],
    sources: [
      { label: 'Wikipedia: 2000 UEFA Cup Final', url: 'https://en.wikipedia.org/wiki/2000_UEFA_Cup_final' },
      { label: 'The Irish Times maç yazısı', url: 'https://www.irishtimes.com/sport/wasteful-arsenal-pay-the-penalty-1.272418' },
    ],
  },
  {
    slug: 'real-madrid-galatasaray-2000-super-kupa',
    level: 'kolay',
    questionId: 29,
    title: 'Real Madrid - Galatasaray: 2000 Süper Kupa',
    description: "Jardel'in altın golüyle gelen 2000 UEFA Süper Kupa ve Galatasaray ilk 11 bulmacası.",
    paragraphs: [
      "UEFA Kupası'nı kazanan Galatasaray, üç ay sonra Monako'da Şampiyonlar Ligi şampiyonu Real Madrid'in karşısına çıktı. Kupa Galipleri Kupası kaldırıldığı için Süper Kupa'da ilk kez UEFA Kupası şampiyonu yer alıyordu.",
      "25 Ağustos 2000'de Louis II Stadyumu'nda Mario Jardel 41. dakikada penaltıdan Galatasaray'ı öne geçirdi. Real Madrid, 79. dakikada Raúl'un yine penaltıdan attığı golle eşitliği sağladı.",
      "Uzatmalarda o dönem yürürlükte olan altın gol kuralı işledi: Jardel'in 102. dakikadaki golü maçı bitirdi ve Galatasaray 2-1 kazandı.",
    ],
    sources: [
      { label: 'UEFA: 2000 Super Cup', url: 'https://www.uefa.com/uefasupercup/news/0250-0c50f17834ea-0281ce4ac370-1000--2000-jardel-doubles-up-for-galatasaray/' },
      { label: 'Wikipedia: 2000 UEFA Super Cup', url: 'https://en.wikipedia.org/wiki/2000_UEFA_Super_Cup' },
    ],
  },
  {
    slug: 'brezilya-turkiye-2002-dunya-kupasi',
    level: 'kolay',
    questionId: 21,
    title: 'Brezilya - Türkiye: 2002 Dünya Kupası',
    description: "2002 Dünya Kupası'ndaki ilk Brezilya maçımız ve Brezilya ilk 11 bulmacası.",
    paragraphs: [
      "Türkiye, 48 yıl aradan sonra döndüğü Dünya Kupası'ndaki ilk maçını 3 Haziran 2002'de Ulsan'da Brezilya'ya karşı oynadı. İlk yarının sonunda Hasan Şaş'ın golüyle öne geçen millîler, soyunma odasına 1-0 üstün gitti.",
      "Ronaldo 50. dakikada eşitliği sağladı; 87. dakikada Rivaldo'nun tartışmalı penaltısı Brezilya'ya 2-1'lik galibiyeti getirdi. Alpay Özalan ve Hakan Ünsal kırmızı kart gördü. Ünsal'ın kornere gönderdiği topun ardından Rivaldo'nun yüzünü tutarak yere düşmesi büyük tepki çekti ve Brezilyalı oyuncu para cezası aldı.",
      "İki takım aynı turnuvanın yarı finalinde yeniden karşılaştı. Brezilya o maçı 1-0 kazanıp şampiyon olurken Türkiye turnuvayı üçüncü sırada tamamladı.",
    ],
    sources: [
      { label: 'Dawn (Reuters): Brazil 2 Turkey 1', url: 'https://www.dawn.com/news/39984' },
      { label: 'RSSSF: World Cup 2002', url: 'https://rsssf.org/tables/2002f.html' },
    ],
  },
  {
    slug: 'chelsea-besiktas-2003-sampiyonlar-ligi',
    level: 'zor',
    questionId: 26,
    title: 'Chelsea - Beşiktaş: Stamford Bridge 2003',
    description: "Sergen Yalçın'ın iki golüyle gelen 2003 Chelsea galibiyeti ve Chelsea ilk 11 bulmacası.",
    paragraphs: [
      "1 Ekim 2003'te Beşiktaş, Roman Abramoviç'in satın aldığı ve pahalı transferlerle yeniden kurulan Chelsea'nin sahasına çıktı. Ev sahibi maçın favorisiydi.",
      "Sergen Yalçın ilk yarıda bulduğu iki golle skoru belirledi. Beşiktaş maçın bir bölümünü on kişi oynamasına rağmen 2-0'lık üstünlüğünü korudu.",
      "Bu sonuç, Chelsea'nin Abramoviç dönemindeki ilk yenilgisi olarak kayda geçti.",
    ],
    sources: [
      { label: 'UEFA: Ten-man Beşiktaş show steel', url: 'https://www.uefa.com/uefachampionsleague/news/025a-0eaad50c0761-71648ce9788c-1000--ten-man-besiktas-show-steel' },
    ],
  },
  {
    slug: 'turkiye-cek-cumhuriyeti-euro-2008',
    level: 'kolay',
    questionId: 6,
    title: 'Türkiye - Çek Cumhuriyeti: EURO 2008 geri dönüşü',
    description: "2-0'dan 3-2'ye: EURO 2008 Çek Cumhuriyeti maçı ve millî takım ilk 11 bulmacası.",
    paragraphs: [
      "15 Haziran 2008'de Cenevre'de iki takım için de çeyrek final bileti bu maça bağlıydı. Çekler Jan Koller ve Jaroslav Plašil'in golleriyle 2-0 öne geçti.",
      "Arda Turan 75. dakikada farkı bire indirdi. 87. dakikada kaleci Petr Čech'in elinden kaçırdığı topu Nihat Kahveci tamamladı; iki dakika sonra yine Nihat'ın şık vuruşu skoru 3-2 yaptı.",
      "Maçın sonunda kaleci Volkan Demirel, Koller'i ittiği için kırmızı kart gördü ve Hırvatistan'la oynanan çeyrek finalde forma giyemedi.",
    ],
    sources: [
      { label: 'UEFA: Turkey 3-2 Czech Republic', url: 'https://www.uefa.com/uefaeuro/history/news/025b-0f0b1823034c-c2412c4fb4a6-1000--turkey-3-2-czech-rep-the-full-story' },
    ],
  },
  {
    slug: 'turkiye-hirvatistan-euro-2008-ceyrek-final',
    level: 'zor',
    questionId: 13,
    title: 'Hırvatistan - Türkiye: EURO 2008 çeyrek finali',
    description: "Semih Şentürk'ün son saniye golü, penaltılar ve Hırvatistan ilk 11 bulmacası.",
    paragraphs: [
      "20 Haziran 2008'de Viyana'daki çeyrek final uzun süre golsüz gitti. Ivan Klasnić 119. dakikada Hırvatistan'ı öne geçirdiğinde maç bitmiş görünüyordu.",
      "Uzatmaların son anlarında Semih Şentürk'ün savunmaya çarpıp ağlara giden şutu skoru 1-1'e getirdi ve maç penaltılara kaldı.",
      "Penaltılarda Luka Modrić ve Ivan Rakitić kaçırdı, Rüştü Reçber Mladen Petrić'in vuruşunu kurtardı. 3-1 kazanan Türkiye, Avrupa Şampiyonası tarihinde ilk kez yarı finale yükseldi ve Almanya'nın rakibi oldu.",
    ],
    sources: [
      { label: 'UEFA maç raporu', url: 'https://www.uefa.com/uefaeuro/match/301700--croatia-vs-turkey/postmatch/report/' },
      { label: '11v11: Croatia v Turkey', url: 'https://www.11v11.com/matches/croatia-v-turkey-20-june-2008-281406/' },
    ],
  },
  {
    slug: 'fenerbahce-chelsea-2008-ceyrek-final',
    level: 'kolay',
    questionId: 19,
    title: 'Fenerbahçe - Chelsea: 2008 çeyrek finali',
    description: "Fenerbahçe'nin 2-1'lik Şampiyonlar Ligi zaferi ve Chelsea ilk 11 bulmacası.",
    paragraphs: [
      "Fenerbahçe 2007/08 sezonunda Şampiyonlar Ligi çeyrek finaline yükseldi. 2 Nisan 2008'de İstanbul'daki ilk maça Chelsea hızlı başladı: 13. dakikada Florent Malouda'nın ortası Deivid'e çarpıp Fenerbahçe ağlarına gitti.",
      "İkinci yarıda Colin Kazım-Richards eşitliği sağladı. Kendi kalesine gol atan Deivid, maçın sonlarına doğru uzaktan attığı şutla skoru 2-1'e getirip akşamın kahramanı oldu.",
      "Londra'daki rövanşı Chelsea 2-0 kazandı ve toplamda 3-2'lik skorla yarı finale çıktı.",
    ],
    sources: [
      { label: 'UEFA: Deivid crowns Fenerbahçe fightback', url: 'https://www.uefa.com/uefachampionsleague/news/0254-0d7bd3b2a2b4-2532fdd969ef-1000--deivid-crowns-fenerbahce-fightback' },
    ],
  },
  {
    slug: 'galatasaray-real-madrid-2013-ceyrek-final',
    level: 'kolay',
    questionId: 11,
    title: 'Galatasaray - Real Madrid: 2013 çeyrek finali',
    description: "Eboué, Sneijder ve Drogba'nın golleriyle 3-2'lik gece ve Galatasaray ilk 11 bulmacası.",
    paragraphs: [
      "İlk maçı Madrid'de 3-0 kaybeden Galatasaray, 9 Nisan 2013'te İstanbul'daki rövanşa zor bir hedefle çıktı. Cristiano Ronaldo'nun 8. dakikadaki golü işi daha da güçleştirdi.",
      "İkinci yarıda Emmanuel Eboué 57. dakikada eşitliği sağladı. Wesley Sneijder 71., Didier Drogba ise bir dakika sonra 72. dakikada gol atınca skor 3-1 oldu ve tur umudu yeniden doğdu.",
      "Ronaldo uzatma dakikalarında bir gol daha attı. Galatasaray sahadan 3-2 galip ayrıldı, Real Madrid ise toplamda 5-3'le yarı finale yükseldi.",
    ],
    sources: [
      { label: 'UEFA: Madrid survive Galatasaray fightback', url: 'https://www.uefa.com/uefachampionsleague/news/0208-0e9f4110320f-ccf57ff59b7d-1000--madrid-survive-galatasaray-fightback' },
      { label: 'ESPN maç raporu', url: 'https://www.espn.com/soccer/report/_/gameId/363611' },
    ],
  },
  {
    slug: 'besiktas-liverpool-2015-avrupa-ligi',
    level: 'kolay',
    questionId: 37,
    title: 'Beşiktaş - Liverpool: 2015 penaltı gecesi',
    description: "Tolgay Arslan'ın golü, 5-4 biten penaltılar ve Beşiktaş ilk 11 bulmacası.",
    paragraphs: [
      "Avrupa Ligi son 32 turunun ilk maçını Liverpool, Mario Balotelli'nin penaltı golüyle 1-0 kazanmıştı. Rövanş 26 Şubat 2015'te İstanbul Atatürk Olimpiyat Stadı'nda oynandı.",
      "Tolgay Arslan 72. dakikada attığı golle iki maçın toplamını 1-1'e getirdi. Uzatmalarda başka gol çıkmayınca tur penaltılara kaldı.",
      "Penaltı serisinde tek kaçıran Dejan Lovren oldu. Beşiktaş 5-4'lük sonuçla son 16 turuna yükseldi.",
    ],
    sources: [
      { label: "UEFA: Beşiktaş 'settle score' with Liverpool", url: 'https://www.uefa.com/uefaeuropaleague/news/021e-0e9ac66b692b-3f0fb3c5c9ae-1000--besiktas-settle-score-with-liverpool' },
      { label: 'Sky Sports maç raporu', url: 'https://www.skysports.com/football/besiktas-vs-liverpool/report/329802' },
    ],
  },
  {
    slug: 'turkiye-fransa-2019-konya',
    level: 'kolay',
    questionId: 25,
    title: 'Türkiye - Fransa: Konya 2019',
    description: "Dünya şampiyonunu 2-0 yendiğimiz EURO 2020 eleme maçı ve millî takım ilk 11 bulmacası.",
    paragraphs: [
      "8 Haziran 2019'da Türkiye, EURO 2020 elemelerinde bir yıl önce dünya şampiyonu olan Fransa'yı Konya'da ağırladı.",
      "Kaan Ayhan 30. dakikada kafayla perdeyi açtı. Cengiz Ünder 40. dakikada sert bir vuruşla farkı ikiye çıkardı ve skor maçın sonuna kadar değişmedi.",
      "Millî takım tarihinde ilk kez görevdeki dünya şampiyonu Fransa'yı yendi ve ilk üç maçında gol yemeden 9 puana ulaştı.",
    ],
    sources: [
      { label: 'Eurosport: World champions France stunned by Turkey', url: 'https://www.eurosport.com/football/euro-qualifying/2020/football-news-world-champions-france-stunned-by-turkey_sto7319826/story.shtml' },
      { label: 'The Irish Times: France suffer defeat in Turkey', url: 'https://www.irishtimes.com/sport/soccer/world-champions-france-suffer-defeat-in-turkey-1.3919767' },
    ],
  },
];
