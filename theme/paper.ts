import { MD3DarkTheme, MD3LightTheme, type MD3Theme } from 'react-native-paper';

import { darkColors, lightColors } from './colors';

export const paperLightTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: lightColors.primary,
    secondary: lightColors.accent,
    background: lightColors.background,
    surface: lightColors.surface,
    surfaceVariant: lightColors.surfaceSecondary,
    error: lightColors.danger,
    onPrimary: lightColors.onPrimary,
    onSecondary: lightColors.onPrimary,
    onBackground: lightColors.text,
    onSurface: lightColors.text,
    outline: lightColors.border,
  },
};

export const paperDarkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: darkColors.primary,
    secondary: darkColors.accent,
    background: darkColors.background,
    surface: darkColors.surface,
    surfaceVariant: darkColors.surfaceSecondary,
    error: darkColors.danger,
    onPrimary: darkColors.onPrimary,
    onSecondary: darkColors.onPrimary,
    onBackground: darkColors.text,
    onSurface: darkColors.text,
    outline: darkColors.border,
  },
};
