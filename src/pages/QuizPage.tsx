import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { Clock, ChevronLeft, ChevronRight, Flag, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [quiz, setQuiz] = useState<any>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (id) fetchQuiz();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [id]);

  useEffect(() => {
    if (isStarted && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleFinish();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isStarted, timeLeft]);

  const fetchQuiz = async () => {
    setIsLoading(true);
    const { data } = await supabase
      .from('quizzes')
      .select('*, subjects(name), chapters(name)')
      .eq('id', id)
      .single();
    setQuiz(data);
    if (data?.time_limit) {
      setTimeLeft(data.time_limit * 60);
    }
    setIsLoading(false);
  };

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleAnswer = (optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestion]: optionIndex }));
  };

  const handleFinish = async () => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    let correct = 0;
    const questions = quiz?.questions || [];
    questions.forEach((q: any, i: number) => {
      if (selectedAnswers[i] === q.correct_answer) correct++;
    });
    setScore(correct);
    setIsFinished(true);

    // Save attempt
    if (user) {
      await supabase.from('quiz_attempts').insert({
        user_id: user.id,
        quiz_id: id,
        score: correct,
        total_questions: questions.length,
        correct_answers: correct,
        time_taken: quiz?.time_limit ? (quiz.time_limit * 60 - timeLeft) : 0,
        answers: selectedAnswers,
      });
    }

    toast.success(`Quiz completed! You scored ${correct}/${questions.length}`);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const questions = quiz?.questions || [];
  const currentQ = questions[currentQuestion];
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;
  const accuracy = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-xl" />
        </div>
      </DashboardLayout>
    );
  }

  // Start Screen
  if (!isStarted && !isFinished) {
    return (
      <DashboardLayout>
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => navigate('/mcq-practice')}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-500 mb-6"
          >
            <ChevronLeft size={16} />
            Back to Practice
          </button>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                <Clock size={28} className="text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {quiz?.title}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                {quiz?.subjects?.name} {quiz?.chapters?.name && `- ${quiz.chapters.name}`}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3">
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {questions.length}
                  </p>
                  <p className="text-xs text-gray-500">Questions</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3">
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {quiz?.time_limit || '∞'}
                  </p>
                  <p className="text-xs text-gray-500">Minutes</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3">
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    MCQ
                  </p>
                  <p className="text-xs text-gray-500">Type</p>
                </div>
              </div>

              <Button
                onClick={handleStart}
                className="w-full bg-green-500 hover:bg-green-600 text-white h-12 rounded-full text-base"
              >
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  // Results Screen
  if (isFinished) {
    return (
      <DashboardLayout>
        <div className="max-w-lg mx-auto">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8 text-center">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                accuracy >= 70 ? 'bg-green-100' : accuracy >= 40 ? 'bg-yellow-100' : 'bg-red-100'
              }`}>
                {accuracy >= 70 ? (
                  <CheckCircle size={36} className="text-green-600" />
                ) : (
                  <XCircle size={36} className="text-red-600" />
                )}
              </div>

              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                Quiz Completed!
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                {quiz?.title}
              </p>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 mb-6">
                <p className="text-5xl font-bold text-gray-900 dark:text-white mb-2">
                  {accuracy}%
                </p>
                <p className="text-sm text-gray-500">
                  You got {score} out of {questions.length} correct
                </p>
                <Progress value={accuracy} className="mt-4 h-3" />
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => {
                    setIsStarted(false);
                    setIsFinished(false);
                    setSelectedAnswers({});
                    setCurrentQuestion(0);
                    setScore(0);
                    if (quiz?.time_limit) setTimeLeft(quiz.time_limit * 60);
                  }}
                  variant="outline"
                  className="w-full rounded-full"
                >
                  <RotateCcw size={16} className="mr-2" />
                  Retake Quiz
                </Button>
                <Button
                  onClick={() => navigate('/mcq-practice')}
                  className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full"
                >
                  More Quizzes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  // Quiz Screen
  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        {/* Timer & Progress */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              Q{currentQuestion + 1}/{questions.length}
            </span>
          </div>
          {quiz?.time_limit && (
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${
              timeLeft < 60 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
            }`}>
              <Clock size={14} />
              {formatTime(timeLeft)}
            </div>
          )}
        </div>

        <Progress value={progress} className="h-2 mb-6" />

        {/* Question Card */}
        <Card className="border-0 shadow-lg mb-6">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              {currentQ?.question}
            </h3>

            <div className="space-y-3">
              {currentQ?.options?.map((option: string, i: number) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    selectedAnswers[currentQuestion] === i
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                      : 'border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      selectedAnswers[currentQuestion] === i
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-gray-800 dark:text-gray-200">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="rounded-full"
          >
            <ChevronLeft size={16} className="mr-1" />
            Previous
          </Button>

          <div className="flex gap-2">
            {questions.map((_: any, i: number) => (
              <button
                key={i}
                onClick={() => setCurrentQuestion(i)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i === currentQuestion
                    ? 'bg-green-500'
                    : selectedAnswers[i] !== undefined
                    ? 'bg-green-300'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            ))}
          </div>

          {currentQuestion < questions.length - 1 ? (
            <Button
              onClick={() => setCurrentQuestion(currentQuestion + 1)}
              className="bg-green-500 hover:bg-green-600 text-white rounded-full"
            >
              Next
              <ChevronRight size={16} className="ml-1" />
            </Button>
          ) : (
            <Button
              onClick={handleFinish}
              className="bg-green-500 hover:bg-green-600 text-white rounded-full"
            >
              Finish
              <CheckCircle size={16} className="ml-1" />
            </Button>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
