import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useStore } from './lib/store.jsx';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Onboarding from './pages/Onboarding.jsx';
import AppShell, { NotesSheet, TopicSheet, GoalsSheet } from './pages/AppShell.jsx';
import Reader from './pages/Reader.jsx';
import Loader from './components/Loader.jsx';
import { Privacy, Terms } from './pages/Legal.jsx';
import { ProfileSheet, FeedbackSheet } from './pages/Profile.jsx';
import { PracticeSheet, PracticeTopicSheet } from './pages/Practice.jsx';
import { ReviseSheet } from './pages/Revise.jsx';
import { ProjectsSheet, ProjectSheet } from './pages/Projects.jsx';
import { InterviewSheet } from './pages/Interview.jsx';
import { CertificateSheet, VerifyPage } from './pages/Certificate.jsx';
import { ProfilePage } from './pages/PublicProfile.jsx';
import { HrSheet } from './pages/HrGuide.jsx';
import { ResumeSheet } from './pages/Resume.jsx';
import AtsCheck from './pages/AtsCheck.jsx';
import ResumeBuilder from './pages/ResumeBuilder.jsx';
import Admin from './pages/Admin.jsx';

// Only admins ever download this page.

function Guard({ children, onboarding }) {
  const { user } = useStore();
  const loc = useLocation();
  if (user === undefined) return <Loader />;
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  if (!onboarding && !user.onboarded) return <Navigate to="/onboarding" replace />;
  if (onboarding && user.onboarded) return <Navigate to="/app" replace />;
  return children;
}

export default function App() {
  const { user } = useStore();
  if (user === undefined) return <Loader />;
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/ats-check" element={<AtsCheck />} />
      <Route path="/verify/:id" element={<VerifyPage />} />
      <Route path="/p/:handle" element={<ProfilePage />} />
      <Route path="/onboarding" element={<Guard onboarding><Onboarding /></Guard>} />
      <Route path="/app" element={<Guard><AppShell /></Guard>}>
        <Route index element={null} />
        <Route path="notes" element={<NotesSheet />} />
        <Route path="goals" element={<GoalsSheet />} />
        <Route path="topic/:tid" element={<TopicSheet />} />
        <Route path="practice" element={<PracticeSheet />} />
        <Route path="practice/revise" element={<ReviseSheet />} />
        <Route path="practice/:tid" element={<PracticeTopicSheet />} />
        <Route path="interview" element={<InterviewSheet />} />
        <Route path="certificate" element={<CertificateSheet />} />
        <Route path="resume" element={<ResumeSheet />} />
        <Route path="hr" element={<HrSheet />} />
        <Route path="hr/:cid" element={<HrSheet />} />
        <Route path="projects" element={<ProjectsSheet />} />
        <Route path="projects/:pid" element={<ProjectSheet />} />
        <Route path="profile" element={<ProfileSheet />} />
        <Route path="feedback" element={<FeedbackSheet />} />
      </Route>
      {['/admin', '/admin/:tab', '/admin/:tab/:id'].map((path) => <Route key={path} path={path} element={<Guard><Admin /></Guard>} />)}
      <Route path="/resume/builder" element={<Guard><ResumeBuilder /></Guard>} />
      <Route path="/read/:tid/:lid" element={<Guard><Reader /></Guard>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
