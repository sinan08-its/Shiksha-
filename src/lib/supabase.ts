import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://erjmtbhnamuwililewcg.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_2AJ3dFcUXm4PCvgz2876Tg_TjLawCCh';

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

export type Tables = {
  profiles: {
    id: string;
    email: string;
    full_name: string | null;
    avatar_url: string | null;
    role: 'student' | 'admin';
    study_level: 'hsc' | 'ssc' | 'admission' | 'job' | null;
    created_at: string;
    updated_at: string;
  };
  subscriptions: {
    id: string;
    user_id: string;
    plan: 'free' | 'premium';
    status: 'active' | 'cancelled' | 'expired';
    started_at: string;
    expires_at: string | null;
    created_at: string;
  };
  subjects: {
    id: string;
    name: string;
    name_bn: string;
    level: 'hsc' | 'ssc' | 'admission' | 'job';
    icon: string | null;
    color: string | null;
    order_index: number;
    created_at: string;
  };
  chapters: {
    id: string;
    subject_id: string;
    name: string;
    name_bn: string;
    order_index: number;
    created_at: string;
  };
  lessons: {
    id: string;
    chapter_id: string;
    title: string;
    content: string;
    content_type: 'concept' | 'notes' | 'formulas' | 'important_questions' | 'revision_sheet';
    created_at: string;
  };
  documents: {
    id: string;
    title: string;
    file_url: string;
    doc_type: 'textbook' | 'note' | 'board_question' | 'model_test';
    subject_id: string | null;
    chapter_id: string | null;
    uploaded_by: string;
    created_at: string;
  };
  quizzes: {
    id: string;
    title: string;
    subject_id: string | null;
    chapter_id: string | null;
    quiz_type: 'chapter_wise' | 'subject_wise' | 'mock_exam';
    time_limit: number | null;
    questions: QuizQuestion[];
    created_at: string;
  };
  quiz_attempts: {
    id: string;
    user_id: string;
    quiz_id: string;
    score: number;
    total_questions: number;
    correct_answers: number;
    time_taken: number;
    answers: Record<string, string>;
    created_at: string;
  };
  notes: {
    id: string;
    user_id: string;
    title: string;
    content: string;
    subject_id: string | null;
    chapter_id: string | null;
    created_at: string;
  };
  bookmarks: {
    id: string;
    user_id: string;
    item_type: 'question' | 'note' | 'answer' | 'lesson';
    item_id: string;
    created_at: string;
  };
  chat_sessions: {
    id: string;
    user_id: string;
    title: string;
    created_at: string;
  };
  chat_messages: {
    id: string;
    session_id: string;
    role: 'user' | 'assistant';
    content: string;
    created_at: string;
  };
  analytics: {
    id: string;
    user_id: string;
    study_minutes: number;
    questions_answered: number;
    correct_answers: number;
    quizzes_taken: number;
    date: string;
    created_at: string;
  };
};

type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
};
