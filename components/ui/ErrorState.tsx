import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { useThemeColors } from '@/hooks/useThemeColors';

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
};

export function ErrorState({
  title = 'Algo salió mal',
  description = 'No pudimos cargar esta sección. Probá de nuevo.',
  onRetry,
}: ErrorStateProps) {
  const colors = useThemeColors();

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12 }}>
      <Ionicons name="warning-outline" size={40} color={colors.danger} />
      <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700', textAlign: 'center' }}>
        {title}
      </Text>
      <Text
        style={{
          color: colors.textSecondary,
          fontSize: 15,
          textAlign: 'center',
          lineHeight: 22,
        }}
      >
        {description}
      </Text>
      {onRetry ? (
        <View style={{ marginTop: 12, alignSelf: 'stretch' }}>
          <Button title="Reintentar" variant="outline" onPress={onRetry} />
        </View>
      ) : null}
    </View>
  );
}
