import { createContext, useContext, type ReactNode } from 'react';
import type { UseCases } from '../../application/useCases';

const ContainerContext = createContext<UseCases | null>(null);

export function ContainerProvider({ useCases, children }: { useCases: UseCases; children: ReactNode }) {
  return <ContainerContext.Provider value={useCases}>{children}</ContainerContext.Provider>;
}

export function useUseCases(): UseCases {
  const ctx = useContext(ContainerContext);
  if (!ctx) throw new Error('useUseCases deve ser usado dentro de <ContainerProvider>.');
  return ctx;
}
