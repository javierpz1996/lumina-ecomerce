import { STORAGE_KEYS } from '@/constants';
import { getItem, setItem } from '@/services/storage';
import type { AppSettings } from '@/types';

const DEFAULT_SETTINGS: AppSettings = {
  hasSeenOnboarding: false,
};

export async function getSettings(): Promise<AppSettings> {
  return (await getItem<AppSettings>(STORAGE_KEYS.SETTINGS)) ?? DEFAULT_SETTINGS;
}

export async function saveSettings(settings: AppSettings): Promise<AppSettings> {
  await setItem(STORAGE_KEYS.SETTINGS, settings);
  return settings;
}

export async function touchLastOpened(): Promise<AppSettings> {
  const settings = await getSettings();
  return saveSettings({
    ...settings,
    lastOpenedAt: new Date().toISOString(),
  });
}
