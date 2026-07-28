import { useRouter } from 'expo-router';
import { Dimensions, ImageBackground, Pressable, Text, View } from 'react-native';

import type { Banner as BannerType } from '@/types';

type BannerProps = {
  banner: BannerType;
  width?: number;
  height?: number;
};

const SCREEN_WIDTH = Dimensions.get('window').width;

export function Banner({
  banner,
  width = SCREEN_WIDTH,
  height = 420,
}: BannerProps) {
  const router = useRouter();

  const handlePress = () => {
    if (banner.linkType === 'category' && banner.linkId) {
      router.push(`/category/${banner.linkId}`);
      return;
    }
    if (banner.linkType === 'product' && banner.linkId) {
      router.push(`/product/${banner.linkId}`);
      return;
    }
    router.push('/search');
  };

  return (
    <Pressable onPress={handlePress} style={{ width, height, overflow: 'hidden' }}>
      <ImageBackground
        source={{ uri: banner.image }}
        style={{ width: '100%', height: '100%', justifyContent: 'flex-end' }}
        resizeMode="cover"
      >
        <View
          style={{
            paddingHorizontal: 24,
            paddingBottom: 28,
            paddingTop: 60,
            backgroundColor: 'rgba(0,0,0,0.22)',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: '#FFFFFF',
              fontSize: 34,
              fontWeight: '900',
              letterSpacing: -0.8,
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            {banner.title}
          </Text>
          <Text
            style={{
              color: 'rgba(255,255,255,0.92)',
              fontSize: 15,
              marginTop: 6,
              fontWeight: '400',
              textAlign: 'center',
              maxWidth: 300,
            }}
          >
            {banner.subtitle}
          </Text>
          <View
            style={{
              marginTop: 18,
              backgroundColor: '#FFFFFF',
              paddingHorizontal: 22,
              paddingVertical: 12,
              borderRadius: 30,
            }}
          >
            <Text style={{ color: '#111111', fontSize: 14, fontWeight: '700' }}>
              {banner.ctaLabel}
            </Text>
          </View>
        </View>
      </ImageBackground>
    </Pressable>
  );
}
