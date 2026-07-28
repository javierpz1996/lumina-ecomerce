import { useRouter } from 'expo-router';
import { memo } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';
import type { Category } from '@/types';

type CategoryCardProps = {
  category: Category;
  compact?: boolean;
};

function CategoryCardComponent({ category }: CategoryCardProps) {
  const colors = useThemeColors();
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/category/${category.id}`)}
      style={{ width: 120, gap: 10 }}
    >
      <View
        style={{
          width: 120,
          height: 120,
          backgroundColor: colors.surfaceSecondary,
          overflow: 'hidden',
        }}
      >
        <Image
          source={{ uri: category.image }}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
      </View>
      <Text
        numberOfLines={1}
        style={{
          color: colors.text,
          fontSize: 13,
          fontWeight: '600',
          textAlign: 'left',
        }}
      >
        {category.name}
      </Text>
    </Pressable>
  );
}

export const CategoryCard = memo(CategoryCardComponent);
