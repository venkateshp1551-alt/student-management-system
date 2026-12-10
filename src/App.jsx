
import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import StudentDashboard from './pages/StudentDashboard';
import Login from './pages/Login';

function App() {
  const [session, setSession] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setCheckingSession(false);
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error('Session error:', error.message);
      }

      setSession(data?.session ?? null);
      setCheckingSession(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (checkingSession) {
    return <p style={{ textAlign: 'center', marginTop: '100px' }}>
      Checking login...
    </p>;
  }

  return session ? <StudentDashboard /> : <Login />;
}

export default App;
