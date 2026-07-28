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
import { hasErrors, validateRegister } from '@/utils';

export default function RegisterScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const { register, isAuthenticated, isLoading: authLoading } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!authLoading && isAuthenticated) {
    return <Redirect href="/profile" />;
  }

  const onSubmit = async () => {
    const nextErrors = validateRegister({
      name,
      email,
      phone,
      password,
      confirmPassword,
    });
    setErrors(nextErrors);
    setFormError(null);

    if (hasErrors(nextErrors)) {
      return;
    }

    try {
      setSubmitting(true);
      await register({
        name,
        email,
        password,
        phone: phone.trim() || undefined,
      });
      router.replace('/profile');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo crear la cuenta.';
      setFormError(message);
      Alert.alert('Error', message);
    } finally {
      setSubmitting(false);
    }
  };

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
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
            title="Creá tu cuenta"
            subtitle="Registro 100% local. Sin servidores ni bases de datos externas."
          />

          <View style={{ gap: 16 }}>
            <Input
              label="Nombre"
              value={name}
              onChangeText={(value) => {
                setName(value);
                clearFieldError('name');
              }}
              autoCapitalize="words"
              textContentType="name"
              leftIcon="person-outline"
              error={errors.name}
              placeholder="Tu nombre"
            />

            <Input
              label="Email"
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                clearFieldError('email');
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
              label="Teléfono (opcional)"
              value={phone}
              onChangeText={(value) => {
                setPhone(value);
                clearFieldError('phone');
              }}
              keyboardType="phone-pad"
              textContentType="telephoneNumber"
              leftIcon="call-outline"
              error={errors.phone}
              placeholder="+54 11 0000 0000"
            />

            <Input
              label="Contraseña"
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                clearFieldError('password');
              }}
              secureTextEntry
              textContentType="newPassword"
              leftIcon="lock-closed-outline"
              error={errors.password}
              placeholder="Mínimo 6 caracteres"
            />

            <Input
              label="Confirmar contraseña"
              value={confirmPassword}
              onChangeText={(value) => {
                setConfirmPassword(value);
                clearFieldError('confirmPassword');
              }}
              secureTextEntry
              textContentType="newPassword"
              leftIcon="shield-checkmark-outline"
              error={errors.confirmPassword}
              placeholder="Repetí tu contraseña"
            />

            {formError ? (
              <Text style={{ color: colors.danger, fontSize: 13 }}>{formError}</Text>
            ) : null}

            <Button title="Crear cuenta" loading={submitting} onPress={() => void onSubmit()} />

            <Pressable
              onPress={() => router.push('/(auth)/login')}
              style={{ alignItems: 'center', paddingVertical: 8 }}
            >
              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
                ¿Ya tenés cuenta?{' '}
                <Text style={{ color: colors.accent, fontWeight: '700' }}>Iniciar sesión</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
