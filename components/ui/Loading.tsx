import { ActivityIndicator, Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type LoadingProps = {
  message?: string;
  fullScreen?: boolean;
};

export function Loading({ message = 'Cargando...', fullScreen = false }: LoadingProps) {
  const colors = useThemeColors();

  return (
    <View
      style={{
        flex: fullScreen ? 1 : undefined,
        paddingVertical: fullScreen ? 0 : 40,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        backgroundColor: fullScreen ? colors.background : 'transparent',
      }}
    >
      <ActivityIndicator size="large" color={colors.accent} />
      <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{message}</Text>
    </View>
  );
}
