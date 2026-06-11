import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import {
  Clock, Target, TrendingUp, TrendingDown,
  BookOpen, Flame, BarChart3, Award,
  ChevronUp, ChevronDown,
} from 'lucide-react';

// Chart component using simple div bars
function SimpleBarChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex items-end gap-1.5 h-32">
      {data.map((val, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-sm transition-all hover:opacity-80"
          style={{
            height: `${(val / max) * 100}%`,
            background: color,
            minHeight: '4px',
          }}
          title={`${val}`}
        />
      ))}
    </div>
  );
}

const weeklyData = [45, 60, 30, 90, 75, 50, 80];
const weeklyLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const subjectAccuracy = [
  { subject: 'Physics', accuracy: 82, trend: 'up', questions: 45 },
  { subject: 'Chemistry', accuracy: 75, trend: 'down', questions: 38 },
  { subject: 'Biology', accuracy: 90, trend: 'up', questions: 52 },
  { subject: 'Math', accuracy: 68, trend: 'down', questions: 30 },
  { subject: 'ICT', accuracy: 85, trend: 'up', questions: 25 },
];

const weakTopics = [
  { topic: 'Organic Chemistry Nomenclature', subject: 'Chemistry', accuracy: 45 },
  { topic: 'Integration by Parts', subject: 'Math', accuracy: 52 },
  { topic: 'Electromagnetic Induction', subject: 'Physics', accuracy: 58 },
];

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('week');
  const [analytics, setAnalytics] = useState<any[]>([]);

  useEffect(() => {
    if (user) fetchAnalytics();
  }, [user, timeRange]);

  const fetchAnalytics = async () => {
    const { data } = await supabase
      .from('analytics')
      .select('*')
      .eq('user_id', user?.id)
      .order('date', { ascending: false })
      .limit(30);
    setAnalytics(data || []);
  };

  const totalStudyMinutes = analytics.reduce((sum, a) => sum + (a.study_minutes || 0), 0);
  const totalQuestions = analytics.reduce((sum, a) => sum + (a.questions_answered || 0), 0);
  const totalCorrect = analytics.reduce((sum, a) => sum + (a.correct_answers || 0), 0);
  const overallAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
              Analytics
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Track your study performance and progress.
            </p>
          </div>
          <Tabs value={timeRange} onValueChange={setTimeRange}>
            <TabsList className="h-8">
              <TabsTrigger value="week" className="text-xs px-3">Week</TabsTrigger>
              <TabsTrigger value="month" className="text-xs px-3">Month</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={16} className="text-green-500" />
                <span className="text-xs text-gray-500">Study Time</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.round(totalStudyMinutes / 60)}h
              </p>
              <p className="text-xs text-green-500">+12% vs last week</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target size={16} className="text-blue-500" />
                <span className="text-xs text-gray-500">Accuracy</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {overallAccuracy}%
              </p>
              <p className="text-xs text-green-500">+5% vs last week</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={16} className="text-purple-500" />
                <span className="text-xs text-gray-500">Questions</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {totalQuestions}
              </p>
              <p className="text-xs text-gray-400">Total answered</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Flame size={16} className="text-orange-500" />
                <span className="text-xs text-gray-500">Streak</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                5 days
              </p>
              <p className="text-xs text-orange-500">Keep it up!</p>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Study Chart */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Study Time (hours)</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart
              data={weeklyData}
              color="#22C55E"
            />
            <div className="flex justify-between mt-2">
              {weeklyLabels.map((label) => (
                <span key={label} className="text-xs text-gray-400 flex-1 text-center">
                  {label}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Subject-wise Accuracy */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Subject-wise Accuracy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {subjectAccuracy.map((subject) => (
              <div key={subject.subject}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {subject.subject}
                    </span>
                    {subject.trend === 'up' ? (
                      <ChevronUp size={14} className="text-green-500" />
                    ) : (
                      <ChevronDown size={14} className="text-red-500" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {subject.accuracy}%
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      subject.accuracy >= 80
                        ? 'bg-green-500'
                        : subject.accuracy >= 60
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${subject.accuracy}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-0.5">
                  {subject.questions} questions attempted
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Weak Topics */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingDown size={18} className="text-orange-500" />
              Areas to Improve
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {weakTopics.map((topic) => (
              <div
                key={topic.topic}
                className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl"
              >
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    {topic.topic}
                  </p>
                  <Badge variant="secondary" className="text-xs mt-1">
                    {topic.subject}
                  </Badge>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-orange-600">
                    {topic.accuracy}%
                  </p>
                  <p className="text-xs text-gray-400">accuracy</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
