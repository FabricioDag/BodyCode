import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createUseCases } from './infrastructure/di/container';
import { ContainerProvider } from './presentation/providers/ContainerProvider';
import { SessionProvider } from './presentation/providers/SessionProvider';
import { App } from './presentation/App';
import './presentation/styles/tokens.css';
import './presentation/styles/components.css';
import './presentation/styles/screens.css';

const useCases = createUseCases();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ContainerProvider useCases={useCases}>
      <SessionProvider>
        <App />
      </SessionProvider>
    </ContainerProvider>
  </StrictMode>,
);
