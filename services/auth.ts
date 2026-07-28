import { STORAGE_KEYS } from '@/constants';
import { getItem, removeItem, setItem } from '@/services/storage';
import type { AuthSession, User, UserPreferences } from '@/types';
import { generateId } from '@/utils';

const DEFAULT_PREFERENCES: UserPreferences = {
  notificationsEnabled: true,
  darkMode: 'system',
  language: 'es',
  currency: 'USD',
};

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function getUsers(): Promise<User[]> {
  return (await getItem<User[]>(STORAGE_KEYS.USERS)) ?? [];
}

export async function getSession(): Promise<AuthSession | null> {
  return getItem<AuthSession>(STORAGE_KEYS.SESSION);
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  if (!session) {
    return null;
  }

  const users = await getUsers();
  return users.find((user) => user.id === session.userId) ?? null;
}

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
  phone?: string;
};

export async function registerUser(input: RegisterInput): Promise<User> {
  const email = normalizeEmail(input.email);
  const users = await getUsers();

  if (users.some((user) => user.email === email)) {
    throw new Error('Ya existe una cuenta con ese email.');
  }

  if (input.password.length < 6) {
    throw new Error('La contraseña debe tener al menos 6 caracteres.');
  }

  const user: User = {
    id: generateId('user'),
    name: input.name.trim(),
    email,
    password: input.password,
    phone: input.phone?.trim(),
    addresses: [],
    preferences: DEFAULT_PREFERENCES,
    createdAt: new Date().toISOString(),
  };

  await setItem(STORAGE_KEYS.USERS, [...users, user]);
  return user;
}

export async function loginUser(email: string, password: string): Promise<AuthSession> {
  const normalized = normalizeEmail(email);
  const users = await getUsers();
  const user = users.find((item) => item.email === normalized && item.password === password);

  if (!user) {
    throw new Error('Email o contraseña incorrectos.');
  }

  const session: AuthSession = {
    userId: user.id,
    email: user.email,
    token: generateId('token'),
    loggedInAt: new Date().toISOString(),
  };

  await setItem(STORAGE_KEYS.SESSION, session);
  return session;
}

export async function logoutUser(): Promise<void> {
  await removeItem(STORAGE_KEYS.SESSION);
}

export async function updateUser(userId: string, patch: Partial<User>): Promise<User> {
  const users = await getUsers();
  const index = users.findIndex((user) => user.id === userId);

  if (index === -1) {
    throw new Error('Usuario no encontrado.');
  }

  const updated: User = {
    ...users[index],
    ...patch,
    id: users[index].id,
    email: users[index].email,
    password: patch.password ?? users[index].password,
    createdAt: users[index].createdAt,
  };

  users[index] = updated;
  await setItem(STORAGE_KEYS.USERS, users);
  return updated;
}
