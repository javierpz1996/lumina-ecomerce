import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  getCurrentUser,
  getSession,
  loginUser,
  logoutUser,
  registerUser,
  updateUser,
  type RegisterInput,
} from '@/services';
import type { AuthSession, User } from '@/types';

type AuthContextValue = {
  user: User | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (patch: Partial<User>) => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    const [nextSession, nextUser] = await Promise.all([getSession(), getCurrentUser()]);
    setSession(nextSession);
    setUser(nextUser);
  }, []);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        await refresh();
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [refresh]);

  const login = useCallback(async (email: string, password: string) => {
    const nextSession = await loginUser(email, password);
    const nextUser = await getCurrentUser();
    setSession(nextSession);
    setUser(nextUser);
  }, []);

  const register = useCallback(async (input: RegisterInput) => {
    await registerUser(input);
    const nextSession = await loginUser(input.email, input.password);
    const nextUser = await getCurrentUser();
    setSession(nextSession);
    setUser(nextUser);
  }, []);

  const logout = useCallback(async () => {
    await logoutUser();
    setSession(null);
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    async (patch: Partial<User>) => {
      if (!user) {
        throw new Error('No hay sesión activa.');
      }
      const updated = await updateUser(user.id, patch);
      setUser(updated);
    },
    [user],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      isAuthenticated: Boolean(session && user),
      isLoading,
      login,
      register,
      logout,
      updateProfile,
      refresh,
    }),
    [user, session, isLoading, login, register, logout, updateProfile, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
}
