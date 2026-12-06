import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useStore } from './lib/store.jsx';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Onboarding from './pages/Onboarding.jsx';
import AppShell, { NotesSheet, TopicSheet, GoalsSheet } from './pages/AppShell.jsx';
import Reader from './pages/Reader.jsx';

function Guard({ children, onboarding }) {
  const { user } = useStore();
  const loc = useLocation();
  if (user === undefined) return <div className="splash"><span className="logo-mark">U</span></div>;
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  if (!onboarding && !user.onboarded) return <Navigate to="/onboarding" replace />;
  if (onboarding && user.onboarded) return <Navigate to="/app" replace />;
  return children;
}

export default function App() {
  const { user } = useStore();
  if (user === undefined) return <div className="splash"><span className="logo-mark">U</span></div>;
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/onboarding" element={<Guard onboarding><Onboarding /></Guard>} />
      <Route path="/app" element={<Guard><AppShell /></Guard>}>
        <Route index element={null} />
        <Route path="notes" element={<NotesSheet />} />
        <Route path="goals" element={<GoalsSheet />} />
        <Route path="topic/:tid" element={<TopicSheet />} />
      </Route>
      <Route path="/read/:tid/:lid" element={<Guard><Reader /></Guard>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
