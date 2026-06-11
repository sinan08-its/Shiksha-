import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase';
import { Atom, FlaskConical, Dna, Calculator, Monitor, BookOpen, Languages, Search, Microscope } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  atom: Atom,
  flask: FlaskConical,
  dna: Dna,
  calculator: Calculator,
  monitor: Monitor,
  'book-open': BookOpen,
  languages: Languages,
  microscope: Microscope,
};

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [level, setLevel] = useState('hsc');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSubjects();
  }, [level]);

  const fetchSubjects = async () => {
    setIsLoading(true);
    const { data } = await supabase
      .from('subjects')
      .select('*')
      .eq('level', level)
      .order('order_index');
    setSubjects(data || []);
    setIsLoading(false);
  };

  const filteredSubjects = subjects.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.name_bn?.includes(search)
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
            Subjects
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Browse subjects and chapters for your study level.
          </p>
        </div>

        {/* Level Toggle */}
        <Tabs value={level} onValueChange={setLevel} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="hsc">HSC</TabsTrigger>
            <TabsTrigger value="ssc">SSC</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input
            placeholder="Search subjects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Subjects Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border-0 shadow-sm animate-pulse">
                <CardContent className="p-6 h-32 bg-gray-100 dark:bg-gray-800 rounded-xl" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSubjects.map((subject) => {
              const Icon = iconMap[subject.icon || 'book-open'] || BookOpen;
              return (
                <Card
                  key={subject.id}
                  className="border-0 shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5"
                  onClick={() => navigate(`/subjects/${subject.id}`)}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: subject.color ? `${subject.color}20` : '#E8F2FA' }}
                      >
                        <Icon
                          size={24}
                          style={{ color: subject.color || '#3B82F6' }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                          {subject.name}
                        </h3>
                        {subject.name_bn && (
                          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                            {subject.name_bn}
                          </p>
                        )}
                        <p className="text-xs text-gray-400 mt-1">
                          {level.toUpperCase()} Curriculum
                        </p>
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
