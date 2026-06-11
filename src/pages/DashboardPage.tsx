import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import {
  BookOpen,
  MessageCircle,
  Mic,
  ClipboardList,
  Calendar,
  Bookmark,
  BarChart3,
  Camera,
  Flame,
  Target,
  Clock,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

const quickActions = [
  { icon: MessageCircle, label: 'AI Tutor', desc: 'Chat with AI', href: '/ai-tutor', color: '#E6E1F8' },
  { icon: Mic, label: 'Voice Tutor', desc: 'Talk to learn', href: '/voice-tutor', color: '#F6B5C3' },
  { icon: Camera, label: 'Question Solver', desc: 'Snap & solve', href: '/question-solver', color: '#E8F2FA' },
  { icon: ClipboardList, label: 'MCQ Practice', desc: 'Test yourself', href: '/mcq-practice', color: '#A8DDD8' },
  { icon: BookOpen, label: 'Subjects', desc: 'Browse chapters', href: '/subjects', color: '#F3C38D' },
  { icon: Calendar, label: 'Study Planner', desc: 'Plan your day', href: '/study-planner', color: '#E8F2FA' },
  { icon: Bookmark, label: 'Bookmarks', desc: 'Saved items', href: '/bookmarks', color: '#E6E1F8' },
  { icon: BarChart3, label: 'Analytics', desc: 'Track progress', href: '/analytics', color: '#A8DDD8' },
];

const recentActivities = [
  { action: 'Completed Physics Chapter 3 Quiz', time: '2 hours ago', score: '8/10' },
  { action: 'Asked AI Tutor about Organic Chemistry', time: '5 hours ago', score: null },
  { action: 'Studied Biology Notes - Chapter 2', time: 'Yesterday', score: null },
  { action: 'Completed Daily Goal', time: 'Yesterday', score: '100%' },
];

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F2F5F9] dark:bg-gray-900">
        <div className="animate-spin w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
              Welcome back! 👋
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Here's your study overview for today.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-orange-50 dark:bg-orange-900/20 text-orange-600 px-3 py-1.5 rounded-full text-sm font-medium">
              <Flame size={16} />
              <span>5 day streak</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <Clock size={16} className="text-green-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">2.5h</p>
              <p className="text-xs text-gray-500">Study time today</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <Target size={16} className="text-blue-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">78%</p>
              <p className="text-xs text-gray-500">Avg. accuracy</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <ClipboardList size={16} className="text-purple-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">12</p>
              <p className="text-xs text-gray-500">Quizzes taken</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center">
                  <TrendingUp size={16} className="text-pink-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">85%</p>
              <p className="text-xs text-gray-500">Weekly goal</p>
            </CardContent>
          </Card>
        </div>

        {/* Daily Goal Progress */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Target size={18} className="text-green-500" />
              Daily Goal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                90 minutes / 120 minutes
              </span>
              <span className="text-sm font-medium text-green-600">75%</span>
            </div>
            <Progress value={75} className="h-2" />
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <button
                  key={i}
                  onClick={() => navigate(action.href)}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-green-200 dark:hover:border-green-800 transition-all group text-left"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ background: action.color }}
                  >
                    <Icon size={20} className="text-gray-700" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {action.label}
                    </p>
                    <p className="text-xs text-gray-400">{action.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.map((activity, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-800 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                  {activity.score && (
                    <span className="text-sm font-medium text-green-600 bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full">
                      {activity.score}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Study Recommendation */}
        <Card className="border-0 shadow-sm bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Continue where you left off
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  You were studying HSC Physics - Chapter 3: Newton's Laws of Motion
                </p>
              </div>
              <Button
                onClick={() => navigate('/subjects')}
                className="bg-green-500 hover:bg-green-600 text-white rounded-full"
              >
                Continue Studying
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
