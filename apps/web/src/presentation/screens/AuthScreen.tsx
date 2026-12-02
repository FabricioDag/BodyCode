import { useState } from 'react';
import { Logo } from '../components/Logo';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

export function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  return (
    <main className="auth">
      <section className="auth__panel">
        <Logo size={34} />
        <p className="auth__tagline">Suas medidas, organizadas e sob o seu controle.</p>
      </section>
      <section className="auth__card">
        {mode === 'login' ? (
          <LoginForm onGoToRegister={() => setMode('register')} />
        ) : (
          <RegisterForm onGoToLogin={() => setMode('login')} />
        )}
      </section>
    </main>
  );
}
