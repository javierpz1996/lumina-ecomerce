import { useRouter } from 'expo-router';
import {
  Dimensions,
  Image,
  Pressable,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';

type SubHeroProps = {
  title: string;
  subtitle: string;
  ctaLabel?: string;
  image: ImageSourcePropType;
  height?: number;
  marginTop?: number;
  onPress?: () => void;
};

const SCREEN_WIDTH = Dimensions.get('window').width;

export function SubHero({
  title,
  subtitle,
  ctaLabel = 'Comprar',
  image,
  height = 260,
  marginTop = 32,
  onPress,
}: SubHeroProps) {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
      return;
    }
    router.push('/search');
  };

  return (
    <Pressable
      onPress={handlePress}
      style={{
        width: SCREEN_WIDTH,
        height,
        overflow: 'hidden',
        marginTop,
        backgroundColor: 'transparent',
      }}
    >
      <Image
        source={image}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
        }}
        resizeMode="cover"
      />
      <View
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          paddingHorizontal: 20,
          paddingBottom: 24,
          alignItems: 'flex-start',
          backgroundColor: 'transparent',
        }}
      >
        <Text
          style={{
            color: '#FFFFFF',
            fontSize: 28,
            fontWeight: '900',
            letterSpacing: -0.8,
            textTransform: 'uppercase',
            textAlign: 'left',
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            color: 'rgba(255,255,255,0.92)',
            fontSize: 14,
            marginTop: 6,
            fontWeight: '400',
            textAlign: 'left',
            textTransform: 'uppercase',
            letterSpacing: 0.3,
            maxWidth: 280,
          }}
        >
          {subtitle}
        </Text>
        <View
          style={{
            marginTop: 14,
            backgroundColor: '#FFFFFF',
            paddingHorizontal: 22,
            paddingVertical: 11,
            borderRadius: 30,
          }}
        >
          <Text style={{ color: '#111111', fontSize: 14, fontWeight: '700' }}>
            {ctaLabel}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
