import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ListRenderItem,
} from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type CarouselProps<T> = {
  data: T[];
  renderItem: ListRenderItem<T>;
  keyExtractor: (item: T, index: number) => string;
  itemWidth?: number;
  gap?: number;
  showDots?: boolean;
  pagingEnabled?: boolean;
};

const SCREEN_WIDTH = Dimensions.get('window').width;

export function Carousel<T>({
  data,
  renderItem,
  keyExtractor,
  itemWidth = SCREEN_WIDTH,
  gap = 0,
  showDots = true,
  pagingEnabled = true,
}: CarouselProps<T>) {
  const colors = useThemeColors();
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList<T>>(null);
  const sidePad = gap > 0 ? 20 : 0;

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / Math.max(itemWidth + gap, 1));
    if (next !== index) {
      setIndex(next);
    }
  };

  return (
    <View>
      <FlatList
        ref={listRef}
        horizontal
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        snapToInterval={itemWidth + gap}
        decelerationRate="fast"
        pagingEnabled={pagingEnabled && gap === 0}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingHorizontal: sidePad, gap }}
      />
      {showDots && data.length > 1 ? (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 6,
            marginTop: 12,
          }}
        >
          {data.map((item, i) => (
            <View
              key={keyExtractor(item, i)}
              style={{
                width: i === index ? 18 : 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: i === index ? colors.text : colors.border,
              }}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}
