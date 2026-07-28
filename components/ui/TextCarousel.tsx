import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  Text,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

export type TextCarouselItem = {
  id: string;
  text: string;
};

type TextCarouselProps = {
  items: TextCarouselItem[];
  /** Intervalo de autoplay en ms */
  intervalMs?: number;
};

export function TextCarousel({ items, intervalMs = 4000 }: TextCarouselProps) {
  const colors = useThemeColors();
  const listRef = useRef<FlatList<TextCarouselItem>>(null);
  const indexRef = useRef(0);
  const pausedUntilRef = useRef(0);
  const [trackWidth, setTrackWidth] = useState(0);

  const goTo = (next: number) => {
    if (items.length === 0 || trackWidth <= 0) return;
    const clamped = ((next % items.length) + items.length) % items.length;
    indexRef.current = clamped;
    listRef.current?.scrollToOffset({
      offset: clamped * trackWidth,
      animated: true,
    });
  };

  const pauseAutoplayBriefly = () => {
    pausedUntilRef.current = Date.now() + intervalMs;
  };

  const goPrev = () => {
    pauseAutoplayBriefly();
    goTo(indexRef.current - 1);
  };

  const goNext = () => {
    pauseAutoplayBriefly();
    goTo(indexRef.current + 1);
  };

  useEffect(() => {
    if (items.length <= 1 || trackWidth <= 0) return;

    const timer = setInterval(() => {
      if (Date.now() < pausedUntilRef.current) return;
      goTo(indexRef.current + 1);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [intervalMs, items.length, trackWidth]);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (trackWidth <= 0) return;
    const next = Math.round(e.nativeEvent.contentOffset.x / trackWidth);
    if (next !== indexRef.current && next >= 0 && next < items.length) {
      indexRef.current = next;
    }
  };

  if (items.length === 0) return null;

  return (
    <View
      style={{
        backgroundColor: colors.surfaceSecondary,
        borderBottomWidth: 1,
        borderBottomColor: colors.separator,
      }}
    >
      <View
        style={{
          height: 44,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <Pressable
          onPress={goPrev}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Anuncio anterior"
          style={{
            width: 40,
            height: 44,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="chevron-back" size={18} color={colors.text} />
        </Pressable>

        <View
          style={{ flex: 1, height: 44, overflow: 'hidden' }}
          onLayout={(e) => {
            const width = Math.round(e.nativeEvent.layout.width);
            if (width > 0 && width !== trackWidth) {
              setTrackWidth(width);
            }
          }}
        >
          {trackWidth > 0 ? (
            <FlatList
              ref={listRef}
              horizontal
              data={items}
              keyExtractor={(item) => item.id}
              showsHorizontalScrollIndicator={false}
              pagingEnabled
              onScroll={onScroll}
              scrollEventThrottle={16}
              onScrollBeginDrag={pauseAutoplayBriefly}
              getItemLayout={(_, i) => ({
                length: trackWidth,
                offset: trackWidth * i,
                index: i,
              })}
              renderItem={({ item }) => (
                <View
                  style={{
                    width: trackWidth,
                    height: 44,
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingHorizontal: 4,
                  }}
                >
                  <Text
                    numberOfLines={2}
                    style={{
                      color: colors.text,
                      fontSize: 11,
                      fontWeight: '600',
                      letterSpacing: 0.4,
                      textTransform: 'uppercase',
                      textAlign: 'center',
                      lineHeight: 14,
                    }}
                  >
                    {item.text}
                  </Text>
                </View>
              )}
            />
          ) : null}
        </View>

        <Pressable
          onPress={goNext}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Anuncio siguiente"
          style={{
            width: 40,
            height: 44,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="chevron-forward" size={18} color={colors.text} />
        </Pressable>
      </View>
    </View>
  );
}
