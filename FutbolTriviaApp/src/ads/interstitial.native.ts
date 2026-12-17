import AsyncStorage from '@react-native-async-storage/async-storage';
import { INTERSTITIAL_UNIT_ID } from './ads';

const MIN_GAP_MS = 3 * 60 * 1000; // en az 3 dakika arayla reklam göster
const WAIT_FOR_LOAD_MS = 3500;     // reklam hâlâ yükleniyorsa bu kadar bekle
const LAST_SHOWN_KEY = 'ad_last_shown_at';

let lastShownAt = 0;
let lastShownLoaded = false;
let ad: any = null;
let loaded = false;
let loading = false;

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

function createAndLoad(): void {
  if (loaded || loading || ad) return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { InterstitialAd, AdEventType } = require('react-native-google-mobile-ads');
    const instance = InterstitialAd.createForAdRequest(INTERSTITIAL_UNIT_ID);
    loading = true;
    loaded = false;
    instance.addAdEventListener(AdEventType.LOADED, () => { loaded = true; loading = false; });
    instance.addAdEventListener(AdEventType.ERROR, () => { ad = null; loaded = false; loading = false; });
    ad = instance;
    instance.load();
  } catch {
    ad = null;
    loaded = false;
    loading = false;
  }
}

/**
 * Oyun ekranı focus aldığında çağır — reklamı arka planda önceden yükler.
 */
export function preloadInterstitial(): void {
  loadLastShown(); // arka planda yükle
  createAndLoad();
}

/**
 * Oyundan çıkmadan ÖNCE çağır (navigasyon başlamadan). Önceden yüklenmiş
 * reklam varsa gösterir ve bitene kadar bekler; yavaş yükleniyorsa kısa süre
 * bekler; hazır değilse sessizce geçer.
 */
export async function showInterstitialIfReady(): Promise<void> {
  await loadLastShown();
  if (Date.now() - lastShownAt < MIN_GAP_MS) return;

  return new Promise((resolve) => {
    const show = () => {
      if (!ad || !loaded) return resolve();
      try {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const { AdEventType } = require('react-native-google-mobile-ads');
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          ad = null;
          loaded = false;
          loading = false;
          lastShownAt = Date.now();
          AsyncStorage.setItem(LAST_SHOWN_KEY, String(lastShownAt)).catch(() => {});
          preloadInterstitial(); // bir sonraki için yükle
          resolve();
        };
        ad.addAdEventListener(AdEventType.CLOSED, finish);
        ad.addAdEventListener(AdEventType.ERROR, finish);
        setTimeout(finish, 12000); // güvenlik: navigasyonu hiçbir zaman bloke etme
        ad.show().catch(finish);
      } catch {
        resolve();
      }
    };

    if (loaded) return show();
    if (!loading) return resolve();

    // Reklam hâlâ yükleniyorsa kısa süre bekle
    const start = Date.now();
    const poll = setInterval(() => {
      if (loaded) {
        clearInterval(poll);
        show();
      } else if (!loading || Date.now() - start > WAIT_FOR_LOAD_MS) {
        clearInterval(poll);
        resolve();
      }
    }, 150);
  });
}
