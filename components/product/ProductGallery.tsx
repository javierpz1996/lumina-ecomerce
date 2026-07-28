import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type ProductGalleryProps = {
  images: string[];
  height?: number;
};

const SCREEN_WIDTH = Dimensions.get('window').width;

export function ProductGallery({ images, height = SCREEN_WIDTH }: ProductGalleryProps) {
  const colors = useThemeColors();
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList<string>>(null);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (next !== index) {
      setIndex(next);
    }
  };

  return (
    <View>
      <FlatList
        ref={listRef}
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, i) => `${item}-${i}`}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={{
              width: SCREEN_WIDTH,
              height,
              backgroundColor: colors.surfaceSecondary,
            }}
            resizeMode="cover"
          />
        )}
      />

      {images.length > 1 ? (
        <View
          style={{
            position: 'absolute',
            bottom: 16,
            left: 0,
            right: 0,
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          {images.map((image, i) => (
            <View
              key={`${image}-dot-${i}`}
              style={{
                width: i === index ? 18 : 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: i === index ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
              }}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}
