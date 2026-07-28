import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Appearance,
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from 'react-native';

import { Button, FilterChip } from '@/components/ui';
import { APP_CONFIG } from '@/constants';
import { useThemeColors } from '@/hooks';
import { useAuth, useSettings } from '@/store';
import type { UserPreferences } from '@/types';

const DARK_MODE_OPTIONS: { value: UserPreferences['darkMode']; label: string }[] = [
  { value: 'system', label: 'Sistema' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
];

const LANGUAGE_OPTIONS: { value: UserPreferences['language']; label: string }[] = [
  { value: 'es', label: 'Español' },
  { value: 'en', label: 'English' },
];

const CURRENCY_OPTIONS: { value: UserPreferences['currency']; label: string }[] = [
  { value: 'USD', label: 'USD' },
  { value: 'EUR', label: 'EUR' },
  { value: 'ARS', label: 'ARS' },
];

export default function SettingsScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const { user, isAuthenticated, updateProfile } = useAuth();
  const { settings, updateSettings } = useSettings();

  const [notificationsEnabled, setNotificationsEnabled] = useState(
    user?.preferences.notificationsEnabled ?? true,
  );
  const [darkMode, setDarkMode] = useState<UserPreferences['darkMode']>(
    user?.preferences.darkMode ?? 'system',
  );
  const [language, setLanguage] = useState<UserPreferences['language']>(
    user?.preferences.language ?? 'es',
  );
  const [currency, setCurrency] = useState<UserPreferences['currency']>(
    user?.preferences.currency ?? 'USD',
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) {
      return;
    }
    setNotificationsEnabled(user.preferences.notificationsEnabled);
    setDarkMode(user.preferences.darkMode);
    setLanguage(user.preferences.language);
    setCurrency(user.preferences.currency);
  }, [user]);

  const applyDarkMode = (value: UserPreferences['darkMode']) => {
    setDarkMode(value);
    if (value === 'system') {
      Appearance.setColorScheme(null);
    } else {
      Appearance.setColorScheme(value);
    }
  };

  const savePreferences = async () => {
    if (!user) {
      router.push('/(auth)/login');
      return;
    }

    try {
      setSaving(true);
      await updateProfile({
        preferences: {
          notificationsEnabled,
          darkMode,
          language,
          currency,
        },
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen options={{ title: 'Configuración' }} />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 20,
            padding: 16,
            gap: 6,
          }}
        >
          <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '700' }}>
            {APP_CONFIG.name.toUpperCase()}
          </Text>
          <Text style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>
            Preferencias
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 13, lineHeight: 20 }}>
            Todo se guarda en este dispositivo con AsyncStorage.
          </Text>
        </View>

        {!isAuthenticated ? (
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 20,
              padding: 16,
              gap: 12,
            }}
          >
            <Text style={{ color: colors.text, fontWeight: '600' }}>
              Iniciá sesión para sincronizar preferencias de cuenta
            </Text>
            <Button title="Iniciar sesión" onPress={() => router.push('/(auth)/login')} />
          </View>
        ) : (
          <>
            <SettingsGroup title="Notificaciones">
              <SettingsRow
                icon="notifications-outline"
                label="Alertas de pedidos y ofertas"
                right={
                  <Switch
                    value={notificationsEnabled}
                    onValueChange={setNotificationsEnabled}
                    trackColor={{ true: colors.accent, false: colors.border }}
                  />
                }
              />
            </SettingsGroup>

            <SettingsGroup title="Apariencia">
              <Text style={{ color: colors.textSecondary, fontSize: 13, marginBottom: 8 }}>
                Tema
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {DARK_MODE_OPTIONS.map((option) => (
                  <FilterChip
                    key={option.value}
                    label={option.label}
                    selected={darkMode === option.value}
                    onPress={() => applyDarkMode(option.value)}
                  />
                ))}
              </View>
            </SettingsGroup>

            <SettingsGroup title="Idioma">
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {LANGUAGE_OPTIONS.map((option) => (
                  <FilterChip
                    key={option.value}
                    label={option.label}
                    selected={language === option.value}
                    onPress={() => setLanguage(option.value)}
                  />
                ))}
              </View>
            </SettingsGroup>

            <SettingsGroup title="Moneda">
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {CURRENCY_OPTIONS.map((option) => (
                  <FilterChip
                    key={option.value}
                    label={option.label}
                    selected={currency === option.value}
                    onPress={() => setCurrency(option.value)}
                  />
                ))}
              </View>
            </SettingsGroup>

            <Button
              title="Guardar preferencias"
              loading={saving}
              onPress={() => void savePreferences()}
            />
          </>
        )}

        <SettingsGroup title="App">
          <SettingsRow
            icon="checkmark-circle-outline"
            label="Onboarding visto"
            right={
              <Switch
                value={settings.hasSeenOnboarding}
                onValueChange={(value) => {
                  void updateSettings({ hasSeenOnboarding: value });
                }}
                trackColor={{ true: colors.accent, false: colors.border }}
              />
            }
          />
          <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 8 }}>
            Última apertura:{' '}
            {settings.lastOpenedAt
              ? new Date(settings.lastOpenedAt).toLocaleString('es-AR')
              : '—'}
          </Text>
        </SettingsGroup>

        <SettingsGroup title="Cuenta">
          <Pressable onPress={() => router.push('/orders')}>
            <SettingsRow icon="receipt-outline" label="Mis pedidos" chevron />
          </Pressable>
          {isAuthenticated ? (
            <Pressable onPress={() => router.push('/edit-profile')}>
              <SettingsRow icon="person-outline" label="Editar perfil" chevron />
            </Pressable>
          ) : null}
        </SettingsGroup>
      </ScrollView>
    </View>
  );
}

function SettingsGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const colors = useThemeColors();
  return (
    <View style={{ gap: 10 }}>
      <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>{title}</Text>
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: 20,
          padding: 16,
          gap: 12,
        }}
      >
        {children}
      </View>
    </View>
  );
}

function SettingsRow({
  icon,
  label,
  right,
  chevron,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  right?: React.ReactNode;
  chevron?: boolean;
}) {
  const colors = useThemeColors();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Ionicons name={icon} size={20} color={colors.textSecondary} />
      <Text style={{ color: colors.text, fontSize: 15, flex: 1 }}>{label}</Text>
      {right}
      {chevron ? <Ionicons name="chevron-forward" size={18} color={colors.textMuted} /> : null}
    </View>
  );
}
