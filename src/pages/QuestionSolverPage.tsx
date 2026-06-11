import { useState, useRef } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, Upload, Type, ImageIcon, Sparkles, CheckCircle, BookOpen } from 'lucide-react';
import { toast } from 'sonner';

export default function QuestionSolverPage() {
  const [inputType, setInputType] = useState<'text' | 'image'>('text');
  const [question, setQuestion] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [solution, setSolution] = useState<any>(null);
  const [isSolving, setIsSolving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSolve = async () => {
    if (!question.trim() && !image) {
      toast.error('Please enter a question or upload an image');
      return;
    }

    setIsSolving(true);

    // Simulate AI solving
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setSolution({
      question: question || 'Uploaded image question',
      steps: [
        {
          step: 1,
          title: 'Understand the Problem',
          content: 'First, identify what is given and what needs to be found. Read the question carefully and note down all the given information.',
        },
        {
          step: 2,
          title: 'Identify Relevant Concepts',
          content: 'This question relates to the fundamental principles covered in the NCTB textbook. The key concepts involved are: definitions, formulas, and problem-solving techniques.',
        },
        {
          step: 3,
          title: 'Apply the Formula/Method',
          content: 'Using the appropriate formula from your textbook, substitute the given values and solve step by step. Make sure to show all your work clearly.',
        },
        {
          step: 4,
          title: 'Verify the Answer',
          content: 'Check your answer by substituting it back into the original problem. Ensure the units are correct and the answer makes logical sense.',
        },
      ],
      answer: 'The final answer would be calculated based on the specific question. Always double-check your calculations.',
      reference: {
        source: 'NCTB Textbook',
        subject: 'Physics',
        chapter: 'Chapter 2: Motion',
        page: '45-48',
        type: 'Textbook',
      },
    });

    setIsSolving(false);
    toast.success('Solution generated!');
  };

  const sampleQuestions = [
    'A car moving at 20 m/s accelerates uniformly at 2 m/s² for 5 seconds. Find the final velocity.',
    'Explain the difference between speed and velocity with examples.',
    'Calculate the force needed to accelerate a 10 kg mass at 5 m/s².',
    'What is the chemical formula for photosynthesis? Write the balanced equation.',
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
            Question Solver
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Type or snap a question and get step-by-step solutions.
          </p>
        </div>

        {/* Input Type Tabs */}
        <Tabs value={inputType} onValueChange={(v) => setInputType(v as 'text' | 'image')}>
          <TabsList className="grid w-full max-w-xs grid-cols-2">
            <TabsTrigger value="text" className="flex items-center gap-1.5">
              <Type size={14} />
              Text
            </TabsTrigger>
            <TabsTrigger value="image" className="flex items-center gap-1.5">
              <Camera size={14} />
              Image
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Input Area */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5 space-y-4">
            {inputType === 'text' ? (
              <Textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Type your question here... (Supports Bangla & English)"
                className="min-h-[120px] resize-none"
              />
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8 text-center cursor-pointer hover:border-green-300 dark:hover:border-green-700 transition-colors"
              >
                {image ? (
                  <img src={image} alt="Uploaded" className="max-h-48 mx-auto rounded-lg" />
                ) : (
                  <>
                    <ImageIcon size={36} className="mx-auto text-gray-300 mb-2" />
                    <p className="text-sm text-gray-500">Click to upload or drag an image</p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
                  </>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            )}

            {/* Sample Questions */}
            {!question && !image && (
              <div className="flex flex-wrap gap-2">
                {sampleQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => setQuestion(q)}
                    className="px-3 py-1.5 bg-gray-50 dark:bg-gray-800 rounded-full text-xs text-gray-600 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 transition-colors text-left"
                  >
                    {q.length > 50 ? q.slice(0, 50) + '...' : q}
                  </button>
                ))}
              </div>
            )}

            <Button
              onClick={handleSolve}
              disabled={isSolving || (!question.trim() && !image)}
              className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full"
            >
              {isSolving ? (
                <>
                  <Sparkles size={16} className="mr-2 animate-spin" />
                  Solving...
                </>
              ) : (
                <>
                  <Sparkles size={16} className="mr-2" />
                  Get Solution
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Solution */}
        {solution && (
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" />
                Step-by-Step Solution
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Steps */}
              {solution.steps.map((step: any) => (
                <div key={step.step} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-green-600">{step.step}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {step.content}
                    </p>
                  </div>
                </div>
              ))}

              {/* Final Answer */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 mt-4">
                <p className="text-sm font-semibold text-green-700 dark:text-green-400 mb-1">
                  Final Answer
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {solution.answer}
                </p>
              </div>

              {/* Reference */}
              <div className="flex items-start gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <BookOpen size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-1">Reference</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {solution.reference.source} • {solution.reference.subject} • {solution.reference.chapter} • Page {solution.reference.page}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
