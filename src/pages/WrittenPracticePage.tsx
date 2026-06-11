import { useState } from 'react';
import { useNavigate } from 'react-router';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { PenTool, BookOpen, Send, Clock, CheckCircle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const sampleQuestions = {
  creative: [
    {
      id: 'c1',
      subject: 'Physics',
      question: 'Explain Newton\'s Second Law of Motion with real-life examples. Discuss how this law is applied in everyday situations.',
      marks: 10,
      board: 'Dhaka Board 2023',
    },
    {
      id: 'c2',
      subject: 'Chemistry',
      question: 'Describe the process of electrolysis and explain its industrial applications.',
      marks: 10,
      board: 'Rajshahi Board 2023',
    },
    {
      id: 'c3',
      subject: 'Biology',
      question: 'Explain the process of photosynthesis and its importance in the ecosystem.',
      marks: 10,
      board: 'Chittagong Board 2022',
    },
  ],
  board_style: [
    {
      id: 'b1',
      subject: 'Physics',
      question: 'Define work and energy. Prove that kinetic energy K = 1/2 mv^2.',
      marks: 5,
      board: 'Dhaka Board 2024',
    },
    {
      id: 'b2',
      subject: 'Chemistry',
      question: 'What is periodic table? Explain the trends in atomic radius across a period and down a group.',
      marks: 5,
      board: 'Cumilla Board 2023',
    },
    {
      id: 'b3',
      subject: 'Biology',
      question: 'Describe the structure and function of mitochondria. Why is it called the powerhouse of the cell?',
      marks: 5,
      board: 'Sylhet Board 2023',
    },
  ],
};

export default function WrittenPracticePage() {
  const [activeType, setActiveType] = useState('creative');
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  const [answer, setAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState<any>(null);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!answer.trim()) {
      toast.error('Please write your answer first');
      return;
    }
    setIsSubmitting(true);

    // Simulate AI evaluation
    setTimeout(() => {
      setEvaluation({
        score: Math.floor(Math.random() * 3) + 7,
        maxScore: selectedQuestion?.marks || 10,
        feedback: [
          'Good understanding of the core concepts.',
          'Could include more real-life examples.',
          'Structure is well-organized with clear introduction and conclusion.',
          'Consider adding diagrams for better explanation.',
        ],
        strengths: ['Clear explanation', 'Good structure'],
        improvements: ['Add more examples', 'Include diagrams'],
      });
      setIsSubmitting(false);
      toast.success('Answer evaluated!');
    }, 2000);
  };

  const handleNewQuestion = () => {
    setSelectedQuestion(null);
    setAnswer('');
    setEvaluation(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
            Written Practice
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Practice creative questions and board-style answers with AI evaluation.
          </p>
        </div>

        {!selectedQuestion ? (
          <>
            <Tabs value={activeType} onValueChange={setActiveType}>
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="creative">Creative Questions</TabsTrigger>
                <TabsTrigger value="board_style">Board Style</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="space-y-3">
              {sampleQuestions[activeType as keyof typeof sampleQuestions].map((q) => (
                <Card
                  key={q.id}
                  className="border-0 shadow-sm hover:shadow-md cursor-pointer transition-all"
                  onClick={() => setSelectedQuestion(q)}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {q.subject}
                          </Badge>
                          <span className="text-xs text-gray-400">{q.marks} marks</span>
                        </div>
                        <p className="text-gray-800 dark:text-gray-200 font-medium">
                          {q.question}
                        </p>
                        <p className="text-xs text-gray-400 mt-2">{q.board}</p>
                      </div>
                      <PenTool size={18} className="text-gray-400 flex-shrink-0 mt-1" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <button
              onClick={handleNewQuestion}
              className="text-sm text-gray-500 hover:text-green-500 flex items-center gap-1"
            >
              ← Choose another question
            </button>

            {/* Question Card */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 mb-1">
                  <Badge>{selectedQuestion.subject}</Badge>
                  <Badge variant="outline">{selectedQuestion.marks} marks</Badge>
                </div>
                <CardTitle className="text-base font-semibold">
                  {selectedQuestion.question}
                </CardTitle>
                <p className="text-xs text-gray-400">{selectedQuestion.board}</p>
              </CardHeader>
            </Card>

            {/* Answer Input */}
            {!evaluation ? (
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base">Your Answer</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Write your answer here..."
                    className="min-h-[300px] resize-none"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">
                      {answer.length} characters
                    </span>
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="bg-green-500 hover:bg-green-600 text-white rounded-full"
                    >
                      {isSubmitting ? 'Evaluating...' : 'Submit for Evaluation'}
                      <Sparkles size={16} className="ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              /* Evaluation Results */
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-500" />
                    Evaluation Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Score */}
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 text-center">
                    <p className="text-4xl font-bold text-green-600">
                      {evaluation.score}/{evaluation.maxScore}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Estimated Score
                    </p>
                  </div>

                  {/* Feedback */}
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Feedback
                    </h4>
                    <ul className="space-y-2">
                      {evaluation.feedback.map((f: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="text-green-500 mt-0.5">•</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Strengths & Improvements */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                      <p className="text-xs font-semibold text-blue-600 mb-1">Strengths</p>
                      {evaluation.strengths.map((s: string, i: number) => (
                        <p key={i} className="text-xs text-gray-600">{s}</p>
                      ))}
                    </div>
                    <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-3">
                      <p className="text-xs font-semibold text-orange-600 mb-1">Improve</p>
                      {evaluation.improvements.map((imp: string, i: number) => (
                        <p key={i} className="text-xs text-gray-600">{imp}</p>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handleNewQuestion}
                    className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full"
                  >
                    Practice Another Question
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
