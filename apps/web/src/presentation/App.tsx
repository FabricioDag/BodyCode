import { useSession } from './providers/SessionProvider';
import { AuthScreen } from './screens/AuthScreen';
import { MeasurementsScreen } from './screens/MeasurementsScreen';

export function App() {
  const { user, loading } = useSession();
  if (loading) return <div className="splash" role="status">Carregando…</div>;
  return user ? <MeasurementsScreen user={user} /> : <AuthScreen />;
}
