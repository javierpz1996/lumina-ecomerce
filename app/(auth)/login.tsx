import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { AuthHeader } from '@/components/auth';
import { Button, Input } from '@/components/ui';
import { useThemeColors } from '@/hooks';
import { useAuth } from '@/store';
import { hasErrors, validateLogin } from '@/utils';

export default function LoginScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const { login, isAuthenticated, isLoading: authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!authLoading && isAuthenticated) {
    return <Redirect href="/profile" />;
  }

  const onSubmit = async () => {
    const nextErrors = validateLogin(email, password);
    setErrors(nextErrors);
    setFormError(null);

    if (hasErrors(nextErrors)) {
      return;
    }

    try {
      setSubmitting(true);
      await login(email, password);
      router.replace('/profile');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo iniciar sesión.';
      setFormError(message);
      Alert.alert('Error', message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AuthHeader
            title="Bienvenido de nuevo"
            subtitle="Ingresá con tu cuenta local. Todo queda guardado en este dispositivo."
          />

          <View style={{ gap: 16 }}>
            <Input
              label="Email"
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              textContentType="emailAddress"
              leftIcon="mail-outline"
              error={errors.email}
              placeholder="tu@email.com"
            />

            <Input
              label="Contraseña"
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              secureTextEntry
              textContentType="password"
              leftIcon="lock-closed-outline"
              error={errors.password}
              placeholder="••••••••"
            />

            {formError ? (
              <Text style={{ color: colors.danger, fontSize: 13 }}>{formError}</Text>
            ) : null}

            <Button title="Iniciar sesión" loading={submitting} onPress={() => void onSubmit()} />

            <Pressable
              onPress={() => router.push('/(auth)/register')}
              style={{ alignItems: 'center', paddingVertical: 8 }}
            >
              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
                ¿No tenés cuenta?{' '}
                <Text style={{ color: colors.accent, fontWeight: '700' }}>Crear cuenta</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
