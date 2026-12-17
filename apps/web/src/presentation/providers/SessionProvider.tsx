import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { User } from '../../domain/entities';
import { useUseCases } from './ContainerProvider';

interface SessionValue {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
}

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const useCases = useUseCases();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   let active = true;
  //   useCases.getCurrentUser.execute().then((u) => {
  //     if (!active) return;
  //     setUser(u);
  //     setLoading(false);
  //   });
  //   return () => {
  //     active = false;
  //   };
  // }, [useCases]);


  useEffect(() => {
    let active = true;

    useCases.getCurrentUser.execute()
      .then((u) => {
        if (active) setUser(u);
      })
      .catch((error) => {
        console.error('Erro ao recuperar sessão:', error);
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [useCases]);


  const logout = useCallback(async () => {
    await useCases.logout.execute();
    setUser(null);
  }, [useCases]);

  const value = useMemo(() => ({ user, loading, setUser, logout }), [user, loading, logout]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession deve ser usado dentro de <SessionProvider>.');
  return ctx;
}
