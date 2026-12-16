import AsyncStorage from '@react-native-async-storage/async-storage';
import { INTERSTITIAL_UNIT_ID } from './ads';

const LAST_SHOWN_KEY = 'ad_last_shown_at';
const MIN_GAP_MS = 3 * 60 * 1000; // en az 3 dakika arayla reklam göster

let lastShownAt = 0; // bellek önbelleği; uygulama başlangıcında AsyncStorage'dan yüklenir
let lastShownLoaded = false;
let initialized = false;
let pendingAd: any = null; // preloaded at game start, consumed at game end

async function loadLastShown(): Promise<void> {
  if (lastShownLoaded) return;
  lastShownLoaded = true;
  try {
    const val = await AsyncStorage.getItem(LAST_SHOWN_KEY);
    if (val) lastShownAt = parseInt(val, 10);
  } catch {
    // ignore
  }
}

async function saveLastShown(): Promise<void> {
  try {
    await AsyncStorage.setItem(LAST_SHOWN_KEY, String(lastShownAt));
  } catch {
    // ignore
  }
}

async function ensureInit(): Promise<boolean> {
  if (initialized) return true;
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const mobileAds = require('react-native-google-mobile-ads').default;
    await mobileAds().initialize();
    initialized = true;
    return true;
  } catch {
    return false;
  }
}

/**
 * Oyun ekranı açılırken çağır — reklamı arka planda önceden yükler.
 * Oyun bitiminde reklam hazır olduğu için anında gösterilebilir.
 */
export async function preloadInterstitial(): Promise<void> {
  loadLastShown(); // arka planda yükle — blur geldiğinde hazır olsun
  if (!(await ensureInit())) return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { InterstitialAd, AdEventType } = require('react-native-google-mobile-ads');
    const ad = InterstitialAd.createForAdRequest(INTERSTITIAL_UNIT_ID);
    ad.addAdEventListener(AdEventType.LOADED, () => { pendingAd = ad; });
    ad.addAdEventListener(AdEventType.ERROR, () => {}); // sessizce geç
    ad.load();
  } catch {
    // ignore
  }
}

async function showAd(ad: any): Promise<void> {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { AdEventType } = require('react-native-google-mobile-ads');
  lastShownAt = Date.now();
  saveLastShown();
  await new Promise<void>((resolve) => {
    let done = false;
    const finish = () => { if (done) return; done = true; resolve(); };
    ad.addAdEventListener(AdEventType.CLOSED, finish);
    ad.addAdEventListener(AdEventType.ERROR, finish);
    setTimeout(finish, 12000);
    ad.show().catch(finish);
  });
}

/**
 * Oyuncunun oyundan çıkışında çağır. Önceden yüklenmiş reklam varsa anında
 * gösterir; yoksa o an yüklemeyi dener (fallback). Navigasyonu bloklamaz.
 */
export async function maybeShowInterstitialOnGameEnd(): Promise<void> {
  await loadLastShown();
  if (Date.now() - lastShownAt < MIN_GAP_MS) return;
  // Navigasyon animasyonunun tamamlanması için bekle — aksi hâlde reklam gösterilemez
  await new Promise<void>((r) => setTimeout(r, 400));
  if (!(await ensureInit())) return;

  const preloaded = pendingAd;
  pendingAd = null;

  try {
    if (preloaded) {
      await showAd(preloaded);
      return;
    }
    // Fallback: preload başarısız olduysa sıfırdan yükle + göster
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { InterstitialAd, AdEventType } = require('react-native-google-mobile-ads');
    const ad = InterstitialAd.createForAdRequest(INTERSTITIAL_UNIT_ID);
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = () => { if (done) return; done = true; resolve(); };
      ad.addAdEventListener(AdEventType.LOADED, () => { showAd(ad).then(finish).catch(finish); });
      ad.addAdEventListener(AdEventType.ERROR, finish);
      setTimeout(finish, 12000);
      ad.load();
    });
  } catch {
    // ignore — ads are best-effort
  }
}
