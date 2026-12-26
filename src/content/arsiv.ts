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
  {
    slug: 'manchester-united-fenerbahce-2004',
    level: 'kolay',
    questionId: 48,
    title: "Manchester United - Fenerbahçe: Rooney'nin ilk gecesi",
    description: "2004 Old Trafford maçı, Rooney'nin ilk maçında yaptığı üçleme ve Fenerbahçe ilk 11 bulmacası.",
    paragraphs: [
      "28 Eylül 2004'te Fenerbahçe, Şampiyonlar Ligi grup maçı için Old Trafford'a çıktı. Akşamın hikâyesini Manchester United formasıyla ilk kez oynayan 18 yaşındaki Wayne Rooney yazdı.",
      "Skoru Ryan Giggs açtı. Rooney 17, 28 ve 54. dakikalarda attığı gollerle ilk maçında üçleme yaptı; Ruud van Nistelrooy ve David Bellion da skor tabelasına isimlerini yazdırdı.",
      "Fenerbahçe'nin gollerini Márcio Nobre ve Tuncay Şanlı kaydetti. Maç 6-2 sona erdi ve Rooney'nin çıkışı yıllarca hatırlanan bir ilk maç olarak kaldı.",
    ],
    sources: [
      { label: "UEFA: Rooney's debut hat-trick against Fenerbahçe", url: "https://uefa.com/uefachampionsleague/news/0232-0e9533426655-76c6000802fa-1000--flashback-rooney-s-debut-hat-trick-against-fenerbahce" },
      { label: "ESPN maç raporu", url: "https://www.espn.com/soccer/report/_/gameId/164159" },
    ],
  },
  {
    slug: 'fenerbahce-inter-2007',
    level: 'kolay',
    questionId: 7,
    title: "Fenerbahçe - Inter: Deivid'in volesi",
    description: "İtalya şampiyonuna karşı 1-0'lık Şampiyonlar Ligi galibiyeti ve Fenerbahçe ilk 11 bulmacası.",
    paragraphs: [
      "Fenerbahçe 2007/08 Şampiyonlar Ligi macerasına 19 Eylül 2007'de Şükrü Saracoğlu Stadı'nda İtalya şampiyonu Inter karşısında başladı.",
      "Maçın tek golü ilk yarının sonlarında geldi: Deivid 43. dakikada yaptığı vole vuruşuyla topu ağlara gönderdi. Kalan dakikalarda skor değişmedi.",
      "Bu galibiyet, sarı lacivertlilerin kulüp tarihinde çeyrek finale kadar uzanacak sezonun ilk büyük işaretiydi.",
    ],
    sources: [
      { label: "UEFA: Deivid provides spark to sink Inter", url: "https://www.uefa.com/uefachampionsleague/news/01c5-0e6e8b6e70cc-216d193367ba-1000--deivid-provides-spark-to-sink-inter" },
      { label: "The Irish Times maç yazısı", url: "https://www.irishtimes.com/sport/deivid-gives-fenerbahce-the-points-1.963852" },
    ],
  },
  {
    slug: 'fenerbahce-sevilla-2008',
    level: 'zor',
    questionId: 32,
    title: "Fenerbahçe - Sevilla: 3-2'lik ilk maç",
    description: "2008 son 16 turunun İstanbul ayağı, penaltılarla biten eşleşme ve Sevilla ilk 11 bulmacası.",
    paragraphs: [
      "20 Şubat 2008'de Şampiyonlar Ligi son 16 turunun ilk maçında Fenerbahçe, o yılların Avrupa'da iddialı takımlarından Sevilla'yı ağırladı.",
      "Mateja Kežman 17. dakikada perdeyi açtı. Edu Dracena'nın kendi kalesine golüyle skor eşitlendi; Diego Lugano takımını yeniden öne geçirdi, Julien Escudé yine eşitliği sağladı. Semih Şentürk'ün 87. dakikadaki golü geceyi 3-2 bitirdi.",
      "Rövanşı Sevilla 3-2 kazanınca toplam skor 5-5 oldu ve tur penaltılara kaldı. Kaleci Volkan Demirel üç penaltı kurtardı, Fenerbahçe çeyrek finale yükseldi.",
    ],
    sources: [
      { label: "UEFA: Fenerbahçe edge Sevilla in thriller", url: "https://www.uefa.com/uefachampionsleague/news/01ca-0e6f081db87c-8cbdbd434310-1000/" },
      { label: "UEFA: rövanş maçı", url: "https://www.uefa.com/uefachampionsleague/news/0254-0d7bc1dafa46-1c521275404a-1000/" },
    ],
  },
  {
    slug: 'turkiye-belcika-2010',
    level: 'zor',
    questionId: 15,
    title: "Türkiye - Belçika: 2010'da 3-2",
    description: "EURO 2012 elemelerinde geriden gelen galibiyet ve Belçika ilk 11 bulmacası.",
    paragraphs: [
      "7 Eylül 2010'da İstanbul'da oynanan EURO 2012 eleme maçında Belçika, savunmacısı Daniel Van Buyten'in golüyle öne geçti.",
      "Devre arasından hemen sonra Hamit Altıntop skoru eşitledi, oyuna sonradan giren Semih Şentürk ise millîleri öne geçirdi. Vincent Kompany ikinci sarı karttan oyun dışı kalınca Belçika on kişi kaldı.",
      "Van Buyten ikinci golüyle skoru 2-2'ye getirdi, ancak son sözü Arda Turan söyledi ve maç 3-2 Türkiye'nin üstünlüğüyle tamamlandı.",
    ],
    sources: [
      { label: "UEFA: Arda strike condemns Belgium", url: "https://www.uefa.com/uefaeuro/finals/news/newsid=1516007.html" },
      { label: "worldfootball.net maç anlatımı", url: "https://www.worldfootball.net/report/em-qualifikation-2010-2011-gruppe-a-tuerkei-belgien/liveticker" },
    ],
  },
  {
    slug: 'inter-trabzonspor-2011',
    level: 'zor',
    questionId: 41,
    title: "Inter - Trabzonspor: San Siro zaferi",
    description: "Čelůstka'nın golüyle gelen 2011 San Siro galibiyeti ve Trabzonspor ilk 11 bulmacası.",
    paragraphs: [
      "2011/12 sezonunda Trabzonspor, Fenerbahçe'nin turnuvadan çekilmesinin ardından Şampiyonlar Ligi gruplarına dahil oldu. İlk rakip, sahasındaki Inter'di.",
      "14 Eylül 2011'de maçın tek golü 76. dakikada geldi. Ondřej Čelůstka ceza sahasında boşta kalan topu kaleci Júlio César'ın ağlarına gönderdi.",
      "Trabzonspor San Siro'dan 1-0 galip döndü. Sonuç, haftanın Avrupa'da en çok konuşulan sürprizlerinden biri oldu.",
    ],
    sources: [
      { label: "UEFA: Trabzonspor strike late to stun Inter", url: "https://uefa.com/uefachampionsleague/news/0254-0d7d4638614d-a1ab0c446d13-1000--trabzonspor-strike-late-to-stun-inter" },
      { label: "Sky Sports maç raporu", url: "https://www.skysports.com/football/inter-vs-trabzonspor/report/249403" },
    ],
  },
  {
    slug: 'fenerbahce-benfica-2013',
    level: 'kolay',
    questionId: 14,
    title: "Fenerbahçe - Benfica: 2013 yarı finali",
    description: "Egemen Korkmaz'ın golü, direkten dönen penaltı ve Fenerbahçe ilk 11 bulmacası.",
    paragraphs: [
      "Fenerbahçe 2012/13 sezonunda Avrupa Ligi yarı finaline kadar yükseldi. 25 Nisan 2013'teki ilk maçta rakip Benfica'ydı.",
      "İlk yarının uzatmasında Cristian Baroni'nin penaltısı direkten döndü. Beklenen gol 72. dakikada Egemen Korkmaz'ın kafa vuruşuyla geldi ve maç 1-0 bitti.",
      "Lizbon'daki rövanşta Dirk Kuyt penaltıdan gol atsa da Benfica 3-1 kazandı ve toplamda 3-2'yle finale çıkan taraf oldu.",
    ],
    sources: [
      { label: "UEFA maç raporu", url: "https://www.uefa.com/uefaeuropaleague/season=2013/matches/round=2000360/match=2010091/postmatch/report/index.html" },
      { label: "Eurosport: Korkmaz header seals win", url: "https://www.eurosport.com/football/europa-league/2012-2013/fenerbahce-v-benfica-live_sto3727833/story.shtml" },
    ],
  },
  {
    slug: 'napoli-besiktas-2016',
    level: 'kolay',
    questionId: 8,
    title: "Napoli - Beşiktaş: 2-3",
    description: "Aboubakar'ın son dakika golüyle gelen 2016 Napoli galibiyeti ve Beşiktaş ilk 11 bulmacası.",
    paragraphs: [
      "19 Ekim 2016'da Beşiktaş, Şampiyonlar Ligi grup maçında Napoli deplasmanına çıktı. Adriano'nun erken golüyle siyah beyazlılar öne geçti.",
      "Dries Mertens eşitliği sağladı, Vincent Aboubakar Beşiktaş'ı yeniden öne taşıdı. Napoli, Lorenzo Insigne ile bir penaltı kaçırsa da Manolo Gabbiadini başka bir penaltıdan skoru 2-2 yaptı.",
      "Son sözü yine Aboubakar söyledi: maçın sonlarında attığı kafa golüyle Beşiktaş sahadan 3-2 galip ayrıldı.",
    ],
    sources: [
      { label: "UEFA: Aboubakar heads Beşiktaş to Napoli success", url: "https://www.uefa.com/uefachampionsleague/news/newsid=2404377.html" },
      { label: "Eurosport maç raporu", url: "https://www.eurosport.co.uk/football/aboubakar-gives-besiktas-dramatic-win-at-napoli_sto5918683/story.shtml" },
    ],
  },
  {
    slug: 'fenerbahce-manchester-united-2016',
    level: 'zor',
    questionId: 12,
    title: "Fenerbahçe - Manchester United: 2016",
    description: "Sow'un röveşatası, Lens'in golü ve Manchester United ilk 11 bulmacası.",
    paragraphs: [
      "3 Kasım 2016'da Fenerbahçe, Avrupa Ligi grup maçında José Mourinho'nun Manchester United'ını konuk etti.",
      "Maç daha yeni başlamıştı ki Moussa Sow, Hasan Ali Kaldırım'ın ortasında yaptığı akrobatik vuruşla David de Gea'yı avladı. İkinci yarıda Jeremain Lens farkı ikiye çıkardı.",
      "Wayne Rooney'nin son dakikalarda uzaktan attığı gol sonucu değiştirmedi ve Fenerbahçe 2-1 kazandı.",
    ],
    sources: [
      { label: "Sky Sports maç raporu", url: "https://www.skysports.com/football/fenerbahce-vs-manchester-united/report/367022" },
      { label: "FourFourTwo maç yazısı", url: "https://www.fourfourtwo.com/us/news/fenerbahce-2-manchester-united-1-sow-and-lens-stunners-pile-misery-red-devils" },
    ],
  },
  {
    slug: 'lyon-besiktas-2017',
    level: 'zor',
    questionId: 53,
    title: "Lyon - Beşiktaş: 2017 çeyrek finali",
    description: "Gergin geçen ilk maç, penaltılara kalan rövanş ve Lyon ilk 11 bulmacası.",
    paragraphs: [
      "Avrupa Ligi çeyrek finalinin ilk maçı 13 Nisan 2017'de Lyon'da oynandı. Tribünlerdeki olaylar nedeniyle karşılaşma ertelenme tehlikesi yaşadı.",
      "Ryan Babel'in erken golüyle Beşiktaş uzun süre önde kaldı. Lyon, maçın sonlarında Corentin Tolisso ve Jérémy Morel'in art arda attığı gollerle 2-1 öne geçti.",
      "İstanbul'daki rövanşta Beşiktaş uzatmalarla birlikte toplam skoru dengeledi, ancak penaltılarda gülen taraf Lyon oldu ve yarı finale çıktı.",
    ],
    sources: [
      { label: "UEFA: Beşiktaş - Lyon", url: "https://www.uefa.com/news/025c-0f13917009fb-beaedf9c6982-1000--full-story-besiktas-vs-lyon/" },
      { label: "ESPN: ilk maç raporu", url: "https://www.espn.com/soccer/report/_/gameId/476526" },
    ],
  },
  {
    slug: 'galatasaray-basaksehir-2019',
    level: 'kolay',
    questionId: 16,
    title: "Galatasaray - Başakşehir: 2019 şampiyonluk maçı",
    description: "22. şampiyonluğu getiren 2-1'lik maç ve Galatasaray ilk 11 bulmacası.",
    paragraphs: [
      "19 Mayıs 2019'da Süper Lig'de şampiyonluğu belirleyecek karşılaşmada Galatasaray, en yakın rakibi Başakşehir'i ağırladı.",
      "Konuk ekip Riad Bajić'in golüyle öne geçti. İkinci yarının hemen başında Sofiane Feghouli skoru eşitledi, 64. dakikada Henry Onyekuru galibiyet golünü attı.",
      "2-1'lik sonuçla Galatasaray, sezonun bitmesine bir hafta kala 22. lig şampiyonluğunu garantiledi ve unvanını korudu.",
    ],
    sources: [
      { label: "Euronews: Galatasaray 22. şampiyonluk", url: "https://www.euronews.com/2019/05/19/galatasaray-win-22nd-turkish-title-after-beating-closest-rival" },
      { label: "Hürriyet Daily News", url: "https://www.hurriyetdailynews.com/galatasaray-claims-22nd-turkish-league-title-143560" },
    ],
  },
  {
    slug: 'akhisarspor-galatasaray-2019-super-kupa',
    level: 'zor',
    questionId: 52,
    title: "Akhisarspor - Galatasaray: 2019 Süper Kupa",
    description: "Belhanda'nın golüyle gelen Süper Kupa ve Galatasaray ilk 11 bulmacası.",
    paragraphs: [
      "7 Ağustos 2019'da Süper Kupa için Ankara Eryaman Stadı'nda lig şampiyonu Galatasaray ile Türkiye Kupası sahibi Akhisarspor karşılaştı.",
      "Maçın tek golü 39. dakikada Younes Belhanda'dan geldi. Faslı orta saha aynı zamanda maçın en değerli oyuncusu seçildi.",
      "1-0'lık sonuçla Galatasaray Süper Kupa'yı altıncı kez müzesine götürdü.",
    ],
    sources: [
      { label: "TFF TamSaha: Süper Kupa 2019", url: "https://www.tff.org/Resources/Tamsaha/TFF-Super-Kupa-2019/12-13/" },
      { label: "Cumhuriyet maç haberi", url: "https://www.cumhuriyet.com.tr/haber/tff-super-kupa-6-kez-galatasarayin-1524375" },
    ],
  },
  {
    slug: 'aek-trabzonspor-2019',
    level: 'zor',
    questionId: 38,
    title: "AEK - Trabzonspor: Ekuban'ın üçlemesi",
    description: "Atina'da 3-1 biten play-off maçı ve Trabzonspor ilk 11 bulmacası.",
    paragraphs: [
      "22 Ağustos 2019'da Trabzonspor, Avrupa Ligi play-off turunun ilk maçında AEK'ye konuk oldu. Marko Livaja'nın henüz 4. dakikadaki golü ev sahibini öne geçirdi.",
      "Sonrası Caleb Ekuban'ın gecesiydi. Ganalı forvet 28, 44 ve 70. dakikalarda attığı gollerle üçleme yaptı ve bordo mavililer 3-1 kazandı.",
      "Trabzon'daki rövanşın ardından toplam skor eşitlendi; Trabzonspor deplasman golü kuralıyla gruplara kalan taraf oldu.",
    ],
    sources: [
      { label: "ESPN maç sayfası", url: "https://www.espn.com/soccer/match/_/gameId/556585" },
      { label: "Yeni Şafak (AA): AEK 1-3 Trabzonspor", url: "https://en.yenisafak.com/sports/trabzonspor-beat-aek-3-1-in-uefa-europa-league-playoffs-3498814" },
    ],
  },
  {
    slug: 'turkiye-italya-euro-2020',
    level: 'kolay',
    questionId: 9,
    title: "Türkiye - İtalya: EURO 2020 açılış maçı",
    description: "Roma'daki açılış maçı ve millî takım ilk 11 bulmacası.",
    paragraphs: [
      "Bir yıl ertelenen EURO 2020, 11 Haziran 2021'de Roma Olimpiyat Stadı'nda İtalya - Türkiye maçıyla başladı.",
      "İlk yarı golsüz geçti. 53. dakikada Domenico Berardi'nin ortası Merih Demiral'a çarpıp ağlara gitti; Ciro Immobile 66, Lorenzo Insigne 79. dakikada farkı artırdı.",
      "İtalya 3-0 kazandı ve turnuvanın sonunda kupayı kaldıran takım oldu. Açılış golü, Avrupa Şampiyonası tarihinde bir turnuvayı açan ilk kendi kalesine goldü.",
    ],
    sources: [
      { label: "UEFA: Turkey 0-3 Italy", url: "https://www.uefa.com/uefaeuro/history/news/026a-127f324b5d41-792d51bf431d-1000--turkey-0-3-italy-azzurri-begin-with-a-bang/" },
      { label: "ESPN maç raporu", url: "https://www.espn.com/soccer/report/_/gameId/560344" },
    ],
  },
  {
    slug: 'trabzonspor-monaco-2022',
    level: 'zor',
    questionId: 6,
    title: "Trabzonspor - Monaco: 4-0",
    description: "Trabzon'da farklı Avrupa Ligi galibiyeti ve Trabzonspor ilk 11 bulmacası.",
    paragraphs: [
      "13 Ekim 2022'de Trabzonspor, Avrupa Ligi grup maçında bir hafta önce karşılaştığı Monaco'yu bu kez Trabzon'da ağırladı.",
      "Malang Sarr'ın ilk yarının sonlarında kendi kalesine attığı golle öne geçen bordo mavililer, ikinci yarının başında Vitor Hugo ve ardından Enis Bardhi ile farkı açtı.",
      "69. dakikada Trézéguet'nin golü skoru belirledi. 4-0'lık sonuç, Trabzonspor'un o sezon Avrupa'daki en net galibiyetlerinden biri oldu.",
    ],
    sources: [
      { label: "AS Monaco maç yazısı", url: "https://www.asmonaco.com/en/as-monaco-lose-away-to-trabzonspor/" },
      { label: "ESPN maç sayfası", url: "https://africa.espn.com/football/match/_/gameId/652740" },
    ],
  },
  {
    slug: 'fenerbahce-basaksehir-2023-kupa-finali',
    level: 'kolay',
    questionId: 31,
    title: "Fenerbahçe - Başakşehir: 2023 kupa finali",
    description: "Batshuayi'nin iki golüyle gelen Türkiye Kupası ve Fenerbahçe ilk 11 bulmacası.",
    paragraphs: [
      "2023 Ziraat Türkiye Kupası finali 11 Haziran'da İzmir Gürsel Aksel Stadı'nda Fenerbahçe ile Başakşehir arasında oynandı.",
      "Michy Batshuayi maçın hemen başında takımını öne geçirdi, ilk yarıda bir gol daha atarak skoru 2-0 yaptı. Skor bir daha değişmedi.",
      "Fenerbahçe kupayı yedinci kez kazandı. Başakşehir'in başında ise sarı lacivertlilerin eski futbolcularından Emre Belözoğlu vardı.",
    ],
    sources: [
      { label: "Wikipedia: 2023 Turkish Cup final", url: "https://en.wikipedia.org/wiki/2023_Turkish_Cup_final" },
      { label: "TRT Haber: Türkiye Kupası Fenerbahçe'nin", url: "https://www.trthaber.com/haber/spor/61-turkiye-kupasi-fenerbahcenin-774114.html" },
    ],
  },
  {
    slug: 'galatasaray-manchester-united-2023',
    level: 'kolay',
    questionId: 1,
    title: "Galatasaray - Manchester United: 3-3",
    description: "İki kez iki farktan dönülen 2023 maçı ve Galatasaray ilk 11 bulmacası.",
    paragraphs: [
      "29 Kasım 2023'te İstanbul'daki Şampiyonlar Ligi grup maçında Manchester United, Alejandro Garnacho ve Bruno Fernandes'in golleriyle 2-0 öne geçti.",
      "Hakim Ziyech farkı serbest vuruştan bire indirdi, Scott McTominay yeniden ikiye çıkardı. Ziyech ikinci golünü attı; kaleci André Onana'nın hataları gecenin en çok konuşulan konusu oldu.",
      "71. dakikada Kerem Aktürkoğlu'nun golüyle skor 3-3 oldu ve maç bu sonuçla bitti.",
    ],
    sources: [
      { label: "Sky Sports maç raporu", url: "https://www.skysports.com/football/galatasaray-vs-man-utd/report/498954" },
      { label: "ESPN maç raporu", url: "https://www.espn.com/soccer/report/_/gameId/687609" },
    ],
  },
  {
    slug: 'turkiye-gurcistan-euro-2024',
    level: 'kolay',
    questionId: 52,
    title: "Türkiye - Gürcistan: EURO 2024",
    description: "Arda Güler'in unutulmaz golü ve millî takım ilk 11 bulmacası.",
    paragraphs: [
      "Türkiye EURO 2024'e 18 Haziran'da Dortmund'da, Avrupa Şampiyonası'nda ilk kez yer alan Gürcistan karşısında başladı.",
      "Mert Müldür 25. dakikada harika bir voleyle skoru açtı; Georges Mikautadze ülkesinin turnuva tarihindeki ilk golünü atarak eşitliği sağladı. 65. dakikada Arda Güler uzaktan attığı golle millîleri yeniden öne geçirdi.",
      "Uzatmalarda Gürcistan kalecisi de hücuma katılınca Kerem Aktürkoğlu boş kaleye golünü attı ve maç 3-1 bitti.",
    ],
    sources: [
      { label: "UEFA: Türkiye 3-1 Georgia", url: "https://www.uefa.com/uefaeuro/history/news/028e-1b29ce033a7b-f0319eea90ab-1000--turkiye-3-1-georgia-arda-guler-thunderbolt-lights-up-thr/" },
      { label: "Bundesliga maç raporu", url: "https://bundesliga.com/en/bundesliga/news/turkey-georgia-euro-2024-report-guler-calhanoglu-27874" },
    ],
  },
  {
    slug: 'turkiye-portekiz-euro-2024',
    level: 'kolay',
    questionId: 45,
    title: "Portekiz - Türkiye: EURO 2024",
    description: "Dortmund'daki grup maçı ve Portekiz ilk 11 bulmacası.",
    paragraphs: [
      "EURO 2024'ün ikinci grup maçında Türkiye, 22 Haziran'da Dortmund'da Portekiz'le karşılaştı.",
      "Bernardo Silva ilk yarının ortasında skoru açtı. Kısa süre sonra Samet Akaydin'in geri pası kendi kalesine gitti. İkinci yarıda Cristiano Ronaldo'nun pasında Bruno Fernandes üçüncü golü attı.",
      "3-0 kazanan Portekiz grup liderliğini garantiledi. Türkiye ise sonraki maçta Çekya'yı geçip son 16 turuna kalmayı başardı.",
    ],
    sources: [
      { label: "UEFA: Türkiye 0-3 Portugal", url: "https://www.uefa.com/uefaeuro/history/news/028e-1b31d4eb7621-609f1b58058d-1000--turkiye-0-3-portugal-selecao-sweep-into-last-16" },
      { label: "Sky Sports maç yazısı", url: "https://www.skysports.com/football/news/11095/13154966/euro-2024-turkey-0-3-portugal-bernardo-silva-and-bruno-fernandes-score-as-group-f-top-spot-secured" },
    ],
  },
  {
    slug: 'avusturya-turkiye-euro-2024',
    level: 'kolay',
    questionId: 3,
    title: "Avusturya - Türkiye: EURO 2024 son 16",
    description: "Demiral'ın iki golü, Mert Günok'un kurtarışı ve millî takım ilk 11 bulmacası.",
    paragraphs: [
      "2 Temmuz 2024'te Leipzig'de oynanan son 16 maçında Merih Demiral henüz birinci dakika dolmadan Türkiye'yi öne geçirdi.",
      "Demiral 59. dakikada kafayla ikinci golünü attı. Michael Gregoritsch 66. dakikada farkı bire indirince son bölüm Avusturya baskısıyla geçti.",
      "Uzatma dakikalarında Mert Günok, Christoph Baumgartner'in yakın mesafeden kafa vuruşunu çıkardı. Türkiye 2-1 kazanarak Hollanda'nın çeyrek finaldeki rakibi oldu.",
    ],
    sources: [
      { label: "Sky Sports: Austria 1-2 Turkey", url: "https://www.skysports.com/football/news/19692/13160476/euro-2024-austria-1-2-turkey-merih-demirals-goals-and-mert-gunoks-late-save-take-turkey-to-the-quarter-finals" },
      { label: "TSN: Demiral brace", url: "https://www.tsn.ca/soccer/euro/merih-demiral-s-brace-lifted-turkiye-over-austria-and-into-the-uefa-euro-2024-quarter-finals-1.2143697" },
    ],
  },
  {
    slug: 'galatasaray-tottenham-2024',
    level: 'zor',
    questionId: 18,
    title: "Galatasaray - Tottenham: 2024",
    description: "Osimhen'in iki golüyle 3-2 ve Tottenham ilk 11 bulmacası.",
    paragraphs: [
      "7 Kasım 2024'te Galatasaray, Avrupa Ligi'nde Tottenham'ı İstanbul'da ağırladı. Yunus Akgün 6. dakikada skoru açtı, Will Lankshear kısa sürede eşitledi.",
      "Victor Osimhen ilk yarıda attığı iki golle farkı ikiye çıkardı. Lankshear ikinci sarı karttan atılınca konuk ekip on kişi kaldı.",
      "Dominic Solanke'nin golü Tottenham'ı umutlandırsa da skor 3-2 kaldı. İngiliz ekibi o sezon Avrupa Ligi'ndeki ilk yenilgisini aldı.",
    ],
    sources: [
      { label: "Sky Sports: Galatasaray 3-2 Tottenham", url: "https://www.skysports.com/football/news/11095/13248473/galatasaray-3-2-tottenham-victor-osimhen-nets-twice-to-inflict-first-europa-league-defeat-on-10-player-spurs" },
      { label: "Tottenham Hotspur maç yazısı", url: "https://www.tottenhamhotspur.com/news/1000175/defeat-in-all-action-clash-in-istanbul" },
    ],
  },
];
