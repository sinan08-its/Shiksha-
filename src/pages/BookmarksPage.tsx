import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import {
  Bookmark, HelpCircle, FileText, CheckCircle, BookOpen,
  Trash2, ExternalLink,
} from 'lucide-react';
import { toast } from 'sonner';

const typeConfig: Record<string, { icon: React.ElementType; label: string; color: string }> = {
  question: { icon: HelpCircle, label: 'Question', color: 'bg-blue-50 text-blue-600' },
  note: { icon: FileText, label: 'Note', color: 'bg-green-50 text-green-600' },
  answer: { icon: CheckCircle, label: 'Answer', color: 'bg-purple-50 text-purple-600' },
  lesson: { icon: BookOpen, label: 'Lesson', color: 'bg-orange-50 text-orange-600' },
};

export default function BookmarksPage() {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) fetchBookmarks();
  }, [user, filter]);

  const fetchBookmarks = async () => {
    setIsLoading(true);
    let query = supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', user?.id)
      .order('created_at', { ascending: false });

    if (filter !== 'all') {
      query = query.eq('item_type', filter);
    }

    const { data } = await query;
    setBookmarks(data || []);
    setIsLoading(false);
  };

  const deleteBookmark = async (id: string) => {
    await supabase.from('bookmarks').delete().eq('id', id);
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
    toast.success('Bookmark removed');
  };

  const typeCounts = {
    all: bookmarks.length,
    question: bookmarks.filter((b) => b.item_type === 'question').length,
    note: bookmarks.filter((b) => b.item_type === 'note').length,
    answer: bookmarks.filter((b) => b.item_type === 'answer').length,
    lesson: bookmarks.filter((b) => b.item_type === 'lesson').length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
            Bookmarks
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Your saved questions, notes, and answers.
          </p>
        </div>

        {/* Type Filter */}
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList className="flex flex-wrap h-auto gap-1 bg-transparent p-0">
            {(['all', 'question', 'note', 'answer', 'lesson'] as const).map((type) => (
              <TabsTrigger
                key={type}
                value={type}
                className="px-3 py-1.5 rounded-full text-xs data-[state=active]:bg-green-500 data-[state=active]:text-white"
              >
                {type.charAt(0).toUpperCase() + type.slice(1)} ({typeCounts[type]})
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Bookmarks List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border-0 shadow-sm animate-pulse">
                <CardContent className="h-20 bg-gray-100 dark:bg-gray-800 rounded-xl" />
              </Card>
            ))}
          </div>
        ) : bookmarks.length === 0 ? (
          <Card className="border-0 shadow-sm">
            <CardContent className="py-12 text-center">
              <Bookmark size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500 dark:text-gray-400">
                No bookmarks yet. Save items while studying!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {bookmarks.map((bookmark) => {
              const config = typeConfig[bookmark.item_type] || typeConfig.lesson;
              const Icon = config.icon;
              return (
                <Card
                  key={bookmark.id}
                  className="border-0 shadow-sm hover:shadow-md transition-all group"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${config.color}`}>
                          <Icon size={18} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                              {config.label}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">
                            Bookmarked {bookmark.item_type}
                          </p>
                          <p className="text-xs text-gray-400">
                            {new Date(bookmark.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => deleteBookmark(bookmark.id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
