import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsContent, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import {
  Users, BookOpen, Upload, FileText, BarChart3,
  Shield, Trash2, Eye, Download, X,
} from 'lucide-react';
import { toast } from 'sonner';

export default function AdminPage() {
  const { user, profile, isAdmin, isLoading } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    docType: 'textbook' as string,
    subjectId: '',
  });
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDocuments: 0,
    totalQuizzes: 0,
    totalAttempts: 0,
  });

  useEffect(() => {
    if (!isLoading && (!user || !isAdmin)) {
      navigate('/dashboard');
      return;
    }
    if (isAdmin) {
      fetchData();
    }
  }, [user, isAdmin, isLoading]);

  const fetchData = async () => {
    // Fetch users
    const { data: usersData } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    setUsers(usersData || []);

    // Fetch documents
    const { data: docsData } = await supabase
      .from('documents')
      .select('*, subjects(name)')
      .order('created_at', { ascending: false });
    setDocuments(docsData || []);

    // Fetch stats
    const { count: userCount } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true });
    const { count: docCount } = await supabase
      .from('documents')
      .select('*', { count: 'exact', head: true });
    const { count: quizCount } = await supabase
      .from('quizzes')
      .select('*', { count: 'exact', head: true });
    const { count: attemptCount } = await supabase
      .from('quiz_attempts')
      .select('*', { count: 'exact', head: true });

    setStats({
      totalUsers: userCount || 0,
      totalDocuments: docCount || 0,
      totalQuizzes: quizCount || 0,
      totalAttempts: attemptCount || 0,
    });
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.title) {
      toast.error('Please enter a title');
      return;
    }

    const { error } = await supabase.from('documents').insert({
      title: uploadForm.title,
      doc_type: uploadForm.docType,
      file_url: '#',
      uploaded_by: user?.id,
    });

    if (error) {
      toast.error('Failed to add document');
    } else {
      toast.success('Document added successfully');
      setUploadForm({ title: '', docType: 'textbook', subjectId: '' });
      fetchData();
    }
  };

  const deleteDocument = async (id: string) => {
    await supabase.from('documents').delete().eq('id', id);
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    toast.success('Document deleted');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAdmin) return null;

  const docTypeColors: Record<string, string> = {
    textbook: 'bg-blue-100 text-blue-600',
    note: 'bg-green-100 text-green-600',
    board_question: 'bg-orange-100 text-orange-600',
    model_test: 'bg-purple-100 text-purple-600',
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Shield size={24} className="text-purple-500" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-['Nunito']">
              Admin Panel
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Manage content, users, and analytics.
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <Users size={20} className="text-blue-500 mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalUsers}</p>
              <p className="text-xs text-gray-500">Total Users</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <FileText size={20} className="text-green-500 mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalDocuments}</p>
              <p className="text-xs text-gray-500">Documents</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <BookOpen size={20} className="text-purple-500 mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalQuizzes}</p>
              <p className="text-xs text-gray-500">Quizzes</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <BarChart3 size={20} className="text-orange-500 mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalAttempts}</p>
              <p className="text-xs text-gray-500">Quiz Attempts</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="upload">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="upload">Upload</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload" className="mt-4">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Upload Study Materials</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpload} className="space-y-4 max-w-md">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                      placeholder="e.g., HSC Physics 1st Paper Textbook"
                    />
                  </div>

                  <div>
                    <Label htmlFor="docType">Document Type</Label>
                    <select
                      id="docType"
                      value={uploadForm.docType}
                      onChange={(e) => setUploadForm({ ...uploadForm, docType: e.target.value })}
                      className="w-full h-10 px-3 rounded-md border border-gray-200 dark:border-gray-700 bg-transparent text-sm"
                    >
                      <option value="textbook">Textbook</option>
                      <option value="note">Note</option>
                      <option value="board_question">Board Question</option>
                      <option value="model_test">Model Test</option>
                    </select>
                  </div>

                  <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8 text-center">
                    <Upload size={32} className="mx-auto text-gray-300 mb-2" />
                    <p className="text-sm text-gray-500">Click to upload PDF or drag here</p>
                    <p className="text-xs text-gray-400 mt-1">PDF, DOC up to 20MB</p>
                  </div>

                  <Button type="submit" className="bg-green-500 hover:bg-green-600 text-white rounded-full">
                    Add Document
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="mt-4">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">All Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <FileText size={18} className="text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {doc.title}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <Badge className={`text-xs ${docTypeColors[doc.doc_type] || 'bg-gray-100'}`}>
                              {doc.doc_type}
                            </Badge>
                            {doc.subjects?.name && (
                              <span className="text-xs text-gray-400">{doc.subjects.name}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-2 text-gray-400 hover:text-blue-500">
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => deleteDocument(doc.id)}
                          className="p-2 text-gray-400 hover:text-red-500"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="mt-4">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Registered Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {users.map((u) => (
                    <div
                      key={u.id}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-sm font-medium text-green-600">
                          {u.full_name?.charAt(0)?.toUpperCase() || u.email?.charAt(0)?.toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {u.full_name || 'Unnamed'}
                          </p>
                          <p className="text-xs text-gray-400">{u.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          className={
                            u.role === 'admin'
                              ? 'bg-purple-100 text-purple-600'
                              : 'bg-gray-100 text-gray-600'
                          }
                        >
                          {u.role}
                        </Badge>
                        <span className="text-xs text-gray-400">
                          {new Date(u.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
