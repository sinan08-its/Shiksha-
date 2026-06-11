import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { BookOpen, Clock, Target, TrendingUp, ChevronRight, Filter } from 'lucide-react';

export default function MCQPracticePage() {
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [quizType, setQuizType] = useState('chapter_wise');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuizzes();
  }, [quizType]);

  const fetchQuizzes = async () => {
    setIsLoading(true);
    const { data } = await supabase
      .from('quizzes')
      .select('*, subjects(name), chapters(name)')
      .eq('quiz_type', quizType)
      .order('created_at', { ascending: false });
    setQuizzes(data || []);
    setIsLoading(false);
  };

  const typeLabels: Record<string, string> = {
    chapter_wise: 'Chapter-wise',
    subject_wise: 'Subject-wise',
    mock_exam: 'Mock Exams',
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
            MCQ Practice
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Practice with chapter-wise, subject-wise, and full mock exams.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">24</p>
              <p className="text-xs text-gray-500">Quizzes Available</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">12</p>
              <p className="text-xs text-gray-500">Completed</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">78%</p>
              <p className="text-xs text-gray-500">Avg. Score</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">3</p>
              <p className="text-xs text-gray-500">Mock Exams</p>
            </CardContent>
          </Card>
        </div>

        {/* Quiz Type Tabs */}
        <Tabs value={quizType} onValueChange={setQuizType}>
          <TabsList className="grid w-full max-w-lg grid-cols-3">
            <TabsTrigger value="chapter_wise">Chapter-wise</TabsTrigger>
            <TabsTrigger value="subject_wise">Subject-wise</TabsTrigger>
            <TabsTrigger value="mock_exam">Mock Exams</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Quiz List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border-0 shadow-sm animate-pulse">
                <CardContent className="p-5 h-24 bg-gray-100 dark:bg-gray-800 rounded-xl" />
              </Card>
            ))}
          </div>
        ) : quizzes.length === 0 ? (
          <Card className="border-0 shadow-sm">
            <CardContent className="py-12 text-center">
              <Target size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500 dark:text-gray-400 mb-2">
                No {typeLabels[quizType].toLowerCase()} quizzes available yet.
              </p>
              <p className="text-sm text-gray-400">
                Check back soon as we add more practice questions!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {quizzes.map((quiz) => (
              <Card
                key={quiz.id}
                className="border-0 shadow-sm hover:shadow-md cursor-pointer transition-all"
                onClick={() => navigate(`/quiz/${quiz.id}`)}
              >
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                          {quiz.title}
                        </h3>
                        {quiz.quiz_type === 'mock_exam' && (
                          <Badge className="bg-red-100 text-red-600 hover:bg-red-100">Mock</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        {quiz.subjects?.name && (
                          <span className="flex items-center gap-1">
                            <BookOpen size={12} />
                            {quiz.subjects.name}
                          </span>
                        )}
                        {quiz.chapters?.name && (
                          <span>{quiz.chapters.name}</span>
                        )}
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {quiz.time_limit ? `${quiz.time_limit} min` : 'No limit'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Target size={12} />
                          {quiz.questions?.length || 0} questions
                        </span>
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-gray-400 flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
