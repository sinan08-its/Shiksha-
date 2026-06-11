import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/lib/supabase';
import {
  ArrowLeft, BookOpen, FileText, FlaskConical, HelpCircle,
  ListChecks, Calculator, ScrollText, ChevronRight,
} from 'lucide-react';

const lessonTypeConfig = {
  concept: { icon: BookOpen, label: 'Concepts', color: 'bg-blue-50 text-blue-600' },
  notes: { icon: FileText, label: 'Notes', color: 'bg-green-50 text-green-600' },
  formulas: { icon: Calculator, label: 'Formulas', color: 'bg-purple-50 text-purple-600' },
  important_questions: { icon: HelpCircle, label: 'Important Questions', color: 'bg-orange-50 text-orange-600' },
  revision_sheet: { icon: ScrollText, label: 'Revision Sheet', color: 'bg-pink-50 text-pink-600' },
};

export default function SubjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [subject, setSubject] = useState<any>(null);
  const [chapters, setChapters] = useState<any[]>([]);
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchSubjectData();
    }
  }, [id]);

  useEffect(() => {
    if (selectedChapter) {
      fetchLessons(selectedChapter);
    }
  }, [selectedChapter]);

  const fetchSubjectData = async () => {
    setIsLoading(true);
    const { data: subjectData } = await supabase
      .from('subjects')
      .select('*')
      .eq('id', id)
      .single();
    setSubject(subjectData);

    const { data: chaptersData } = await supabase
      .from('chapters')
      .select('*')
      .eq('subject_id', id)
      .order('order_index');
    setChapters(chaptersData || []);
    if (chaptersData && chaptersData.length > 0) {
      setSelectedChapter(chaptersData[0].id);
    }
    setIsLoading(false);
  };

  const fetchLessons = async (chapterId: string) => {
    const { data } = await supabase
      .from('lessons')
      .select('*')
      .eq('chapter_id', chapterId);
    setLessons(data || []);
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-xl" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/subjects')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
              {subject?.name}
            </h1>
            {subject?.name_bn && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{subject.name_bn}</p>
            )}
          </div>
        </div>

        {/* Chapter Selection */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Chapters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {chapters.map((chapter, i) => (
                <button
                  key={chapter.id}
                  onClick={() => setSelectedChapter(chapter.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-colors ${
                    selectedChapter === chapter.id
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-300">
                      {i + 1}
                    </span>
                    <span className="font-medium text-gray-800 dark:text-gray-200">
                      {chapter.name}
                    </span>
                  </div>
                  <ChevronRight
                    size={16}
                    className={selectedChapter === chapter.id ? 'text-green-500' : 'text-gray-400'}
                  />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Lessons for Selected Chapter */}
        {selectedChapter && (
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                {chapters.find((c) => c.id === selectedChapter)?.name} - Learning Materials
              </CardTitle>
            </CardHeader>
            <CardContent>
              {lessons.length === 0 ? (
                <div className="text-center py-8">
                  <BookOpen size={48} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400">
                    No learning materials available yet for this chapter.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {lessons.map((lesson) => {
                    const config = lessonTypeConfig[lesson.content_type as keyof typeof lessonTypeConfig] || lessonTypeConfig.concept;
                    const Icon = config.icon;
                    return (
                      <div
                        key={lesson.id}
                        className="p-4 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all cursor-pointer"
                        onClick={() => navigate(`/chapter/${selectedChapter}`)}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.color}`}>
                            <Icon size={18} />
                          </div>
                          <div>
                            <Badge variant="secondary" className="text-xs mb-1">
                              {config.label}
                            </Badge>
                            <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                              {lesson.title}
                            </h4>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
