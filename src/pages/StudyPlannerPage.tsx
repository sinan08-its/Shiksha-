import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import {
  Calendar, Clock, Plus, CheckCircle, SkipForward, Trash2,
  Target, Flame, BookOpen, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { toast } from 'sonner';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function StudyPlannerPage() {
  const { user } = useAuth();
  const [plans, setPlans] = useState<any[]>([]);
  const [view, setView] = useState('daily');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [newTask, setNewTask] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) fetchPlans();
  }, [user, currentDate]);

  const fetchPlans = async () => {
    setIsLoading(true);
    const dateStr = currentDate.toISOString().split('T')[0];
    const { data } = await supabase
      .from('study_plans')
      .select('*')
      .eq('user_id', user?.id)
      .eq('plan_date', dateStr)
      .order('created_at', { ascending: true });
    setPlans(data || []);
    setIsLoading(false);
  };

  const addTask = async () => {
    if (!newTask.trim() || !user) return;

    const dateStr = currentDate.toISOString().split('T')[0];
    const { data } = await supabase
      .from('study_plans')
      .insert({
        user_id: user.id,
        title: newTask,
        plan_date: dateStr,
        status: 'pending',
        priority: 'medium',
      })
      .select()
      .single();

    if (data) {
      setPlans((prev) => [...prev, data]);
      setNewTask('');
      toast.success('Task added!');
    }
  };

  const updateStatus = async (planId: string, status: string) => {
    await supabase
      .from('study_plans')
      .update({ status })
      .eq('id', planId);

    setPlans((prev) =>
      prev.map((p) => (p.id === planId ? { ...p, status } : p))
    );

    if (status === 'completed') {
      toast.success('Task completed! Great job!');
    }
  };

  const deleteTask = async (planId: string) => {
    await supabase.from('study_plans').delete().eq('id', planId);
    setPlans((prev) => prev.filter((p) => p.id !== planId));
    toast.success('Task deleted');
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const completedCount = plans.filter((p) => p.status === 'completed').length;
  const totalCount = plans.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const priorityColors: Record<string, string> = {
    high: 'bg-red-100 text-red-600',
    medium: 'bg-yellow-100 text-yellow-600',
    low: 'bg-blue-100 text-blue-600',
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
              Study Planner
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Plan your daily and weekly study schedule.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-orange-50 dark:bg-orange-900/20 text-orange-600 px-3 py-1.5 rounded-full text-sm">
            <Flame size={16} />
            <span>5 day streak</span>
          </div>
        </div>

        {/* Progress */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Today's Progress
              </span>
              <span className="text-sm text-green-600 font-medium">
                {completedCount}/{totalCount} done
              </span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Calendar Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
          >
            <ChevronLeft size={18} />
          </button>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <button
            onClick={() => navigateMonth(1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Calendar Grid */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map((day) => (
                <div key={day} className="text-center text-xs font-medium text-gray-400 py-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: getFirstDayOfMonth(currentDate) }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              {Array.from({ length: getDaysInMonth(currentDate) }).map((_, i) => {
                const day = i + 1;
                const isToday =
                  day === new Date().getDate() &&
                  currentDate.getMonth() === new Date().getMonth() &&
                  currentDate.getFullYear() === new Date().getFullYear();
                return (
                  <button
                    key={day}
                    onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                    className={`aspect-square rounded-lg flex items-center justify-center text-sm transition-colors ${
                      isToday
                        ? 'bg-green-500 text-white'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Add Task */}
        <div className="flex gap-2">
          <Input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder="Add a study task..."
            className="rounded-full"
          />
          <Button
            onClick={addTask}
            className="bg-green-500 hover:bg-green-600 text-white rounded-full px-4"
          >
            <Plus size={16} className="mr-1" />
            Add
          </Button>
        </div>

        {/* Task List */}
        <div className="space-y-2">
          {isLoading ? (
            <div className="animate-pulse space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-14 bg-gray-100 dark:bg-gray-800 rounded-xl" />
              ))}
            </div>
          ) : plans.length === 0 ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="py-8 text-center">
                <Calendar size={36} className="mx-auto text-gray-300 mb-2" />
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  No tasks for this day. Add one above!
                </p>
              </CardContent>
            </Card>
          ) : (
            plans.map((plan) => (
              <div
                key={plan.id}
                className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                  plan.status === 'completed'
                    ? 'bg-green-50 dark:bg-green-900/20'
                    : 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700'
                }`}
              >
                <button
                  onClick={() =>
                    updateStatus(plan.id, plan.status === 'completed' ? 'pending' : 'completed')
                  }
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    plan.status === 'completed'
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300 hover:border-green-400'
                  }`}
                >
                  {plan.status === 'completed' && <CheckCircle size={14} className="text-white" />}
                </button>

                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium truncate ${
                      plan.status === 'completed'
                        ? 'text-gray-400 line-through'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {plan.title}
                  </p>
                </div>

                <Badge className={`text-xs ${priorityColors[plan.priority] || priorityColors.medium}`}>
                  {plan.priority}
                </Badge>

                <button
                  onClick={() => deleteTask(plan.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
