import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

import KadroBul from '../games/KadroBul';
import KariyerYolu from '../games/KariyerYolu';
import ListeyiTamamla from '../games/ListeyiTamamla';
import Top10 from '../games/Top10';

import { useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { showInterstitialIfReady } from '../ads/interstitial';

type Props = NativeStackScreenProps<RootStackParamList, 'Game'>;

export default function GameScreen({ route, navigation }: Props) {
  const { game, difficulty } = route.params;
  const busy = useRef(false);

  // Tüm oyunların navigation.goBack() çağrıları buradan geçer.
  // Reklam navigasyon başlamadan ÖNCE gösterilir (blur yaklaşımının aksine).
  const nav = {
    ...navigation,
    goBack: async () => {
      if (busy.current) return;
      busy.current = true;
      await showInterstitialIfReady();
      busy.current = false;
      navigation.goBack();
    },
  };

  if (game === 'kadro-bul') return <KadroBul difficulty={difficulty} navigation={nav} />;
  if (game === 'kariyer-yolu') return <KariyerYolu difficulty={difficulty} navigation={nav} />;
  if (game === 'listeyi-tamamla') return <ListeyiTamamla difficulty={difficulty} navigation={nav} />;
  if (game === 'top10') return <Top10 difficulty={difficulty} navigation={nav} />;

  return (
    <View style={s.container}>
      <Text style={s.text}>Bilinmeyen oyun: {game}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', justifyContent: 'center', alignItems: 'center' },
  text: { color: '#475569', fontSize: 14 },
});
