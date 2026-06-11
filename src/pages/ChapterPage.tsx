import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { ArrowLeft, BookOpen, FileText, Calculator, HelpCircle, ScrollText, Sparkles } from 'lucide-react';

const lessonTabs = [
  { value: 'concept', label: 'Concepts', icon: BookOpen },
  { value: 'notes', label: 'Notes', icon: FileText },
  { value: 'formulas', label: 'Formulas', icon: Calculator },
  { value: 'important_questions', label: 'Important Qs', icon: HelpCircle },
  { value: 'revision_sheet', label: 'Revision', icon: ScrollText },
];

export default function ChapterPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [chapter, setChapter] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('concept');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) fetchData();
  }, [id]);

  const fetchData = async () => {
    setIsLoading(true);
    const { data: chapterData } = await supabase
      .from('chapters')
      .select('*, subjects(*)')
      .eq('id', id)
      .single();
    setChapter(chapterData);

    const { data: lessonsData } = await supabase
      .from('lessons')
      .select('*')
      .eq('chapter_id', id);
    setLessons(lessonsData || []);
    setIsLoading(false);
  };

  const filteredLessons = lessons.filter((l) => l.content_type === activeTab);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <div>
            <p className="text-xs text-gray-400">{chapter?.subjects?.name}</p>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white font-['Nunito']">
              {chapter?.name}
            </h1>
          </div>
        </div>

        {/* AI Help Banner */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white text-sm">
                Need help understanding this chapter?
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Ask our AI Tutor for personalized explanations
              </p>
            </div>
          </div>
          <Button
            onClick={() => navigate('/ai-tutor')}
            size="sm"
            className="bg-green-500 hover:bg-green-600 text-white rounded-full"
          >
            Ask AI
          </Button>
        </div>

        {/* Lesson Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="flex flex-wrap h-auto gap-1 bg-transparent p-0">
            {lessonTabs.map((tab) => {
              const Icon = tab.icon;
              const count = lessons.filter((l) => l.content_type === tab.value).length;
              return (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg data-[state=active]:bg-green-50 data-[state=active]:text-green-600 data-[state=active]:shadow-none"
                >
                  <Icon size={14} />
                  <span className="text-xs">{tab.label}</span>
                  {count > 0 && (
                    <Badge variant="secondary" className="text-xs ml-1 h-5 px-1.5">
                      {count}
                    </Badge>
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {lessonTabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="mt-4">
              {filteredLessons.length === 0 ? (
                <Card className="border-0 shadow-sm">
                  <CardContent className="py-12 text-center">
                    <tab.icon size={48} className="mx-auto text-gray-300 mb-3" />
                    <p className="text-gray-500 dark:text-gray-400">
                      No {tab.label.toLowerCase()} available yet.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {filteredLessons.map((lesson) => (
                    <Card key={lesson.id} className="border-0 shadow-sm">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base font-semibold">
                          {lesson.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="prose dark:prose-invert max-w-none">
                          <div
                            className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap"
                            dangerouslySetInnerHTML={{
                              __html: lesson.content
                                .replace(/\n/g, '<br/>')
                                .replace(/#{3}\s(.+)/g, '<h3 class="text-lg font-bold mt-4 mb-2">$1</h3>')
                                .replace(/#{2}\s(.+)/g, '<h2 class="text-xl font-bold mt-4 mb-2">$1</h2>')
                                .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                            }}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
