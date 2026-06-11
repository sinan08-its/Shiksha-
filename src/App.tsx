import { Routes, Route, Navigate } from 'react-router';
import { AuthProvider } from '@/hooks/useAuth';
import { ThemeProvider } from '@/hooks/useTheme';
import { Toaster } from '@/components/ui/sonner';

// Pages
import LandingPage from '@/pages/LandingPage';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import ResetPasswordPage from '@/pages/ResetPasswordPage';
import DashboardPage from '@/pages/DashboardPage';
import SubjectsPage from '@/pages/SubjectsPage';
import SubjectDetailPage from '@/pages/SubjectDetailPage';
import ChapterPage from '@/pages/ChapterPage';
import MCQPracticePage from '@/pages/MCQPracticePage';
import QuizPage from '@/pages/QuizPage';
import WrittenPracticePage from '@/pages/WrittenPracticePage';
import AITutorPage from '@/pages/AITutorPage';
import VoiceTutorPage from '@/pages/VoiceTutorPage';
import QuestionSolverPage from '@/pages/QuestionSolverPage';
import StudyPlannerPage from '@/pages/StudyPlannerPage';
import BookmarksPage from '@/pages/BookmarksPage';
import AnalyticsPage from '@/pages/AnalyticsPage';
import AdminPage from '@/pages/AdminPage';
import NotFoundPage from '@/pages/NotFoundPage';

import './App.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/subjects" element={<SubjectsPage />} />
          <Route path="/subjects/:id" element={<SubjectDetailPage />} />
          <Route path="/chapter/:id" element={<ChapterPage />} />
          <Route path="/mcq-practice" element={<MCQPracticePage />} />
          <Route path="/quiz/:id" element={<QuizPage />} />
          <Route path="/written-practice" element={<WrittenPracticePage />} />
          <Route path="/ai-tutor" element={<AITutorPage />} />
          <Route path="/voice-tutor" element={<VoiceTutorPage />} />
          <Route path="/question-solver" element={<QuestionSolverPage />} />
          <Route path="/study-planner" element={<StudyPlannerPage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Toaster position="top-right" />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
