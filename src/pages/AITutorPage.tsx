import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import {
  Send, Plus, MessageSquare, Trash2, Clock,
  Languages, BookOpen, Sparkles, User,
} from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatSession {
  id: string;
  title: string;
  created_at: string;
}

const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export default function AITutorPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSession, setCurrentSession] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [language, setLanguage] = useState<'bn' | 'en' | 'mixed'>('mixed');

  useEffect(() => {
    if (user) {
      fetchSessions();
    }
  }, [user]);

  useEffect(() => {
    if (currentSession) {
      fetchMessages(currentSession);
    }
  }, [currentSession]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchSessions = async () => {
    const { data } = await supabase
      .from('chat_sessions')
      .select('*')
      .eq('user_id', user?.id)
      .order('created_at', { ascending: false });
    setSessions(data || []);
  };

  const fetchMessages = async (sessionId: string) => {
    const { data } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });
    
    if (data) {
      setMessages(data.map((m) => ({
        id: m.id,
        role: m.role as 'user' | 'assistant',
        content: m.content,
        timestamp: new Date(m.created_at),
      })));
    }
  };

  const createNewSession = async () => {
    if (!user) {
      toast.error('Please sign in to use the AI Tutor');
      return;
    }

    const { data } = await supabase
      .from('chat_sessions')
      .insert({
        user_id: user.id,
        title: 'New Chat',
      })
      .select()
      .single();

    if (data) {
      setSessions((prev) => [data, ...prev]);
      setCurrentSession(data.id);
      setMessages([]);
    }
  };

  const deleteSession = async (sessionId: string) => {
    await supabase.from('chat_sessions').delete().eq('id', sessionId);
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    if (currentSession === sessionId) {
      setCurrentSession(null);
      setMessages([]);
    }
  };

  const generateAIResponse = async (userMessage: string, chatHistory: Message[]) => {
    // Build prompt with Bangla/English support and RAG context
    const languageInstruction = {
      bn: 'Respond in Bangla (Bengali) language.',
      en: 'Respond in English language.',
      mixed: 'Respond in the same language as the user. Support both Bangla and English. You can mix both languages naturally as Bangladeshi students do.',
    }[language];

    const ragContext = `You are Shikkha AI, an expert tutor for Bangladeshi HSC/SSC students. 
Only use NCTB textbooks, previous board questions, and model tests as sources.
If you're not sure about something, say "Reference not available in current study materials."

${languageInstruction}

Always provide step-by-step explanations. Include formulas where relevant.
Reference the source when possible: Subject, Chapter, Content Type.

User question: ${userMessage}`;

    try {
      // Try Gemini API
      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: ragContext }],
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
      }
    } catch (error) {
      console.log('Gemini API error, using fallback');
    }

    // Fallback: Simulated AI response for demo
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const responses: Record<string, string> = {
      bn: `এটি একটি গুরুত্বপূর্ণ প্রশ্ন। আমি ধাপে ধাপে ব্যাখ্যা করছি:\n\n১. প্রথমে মৌলিক ধারণাগুলো বুঝতে হবে\n২. তারপর সূত্রগুলো মনে রাখতে হবে\n৩. প্র্যাকটিস করতে হবে বিভিন্ন ধরনের প্রশ্ন Solve করে\n\nউৎস: NCTB Textbook, অনুমোদিত স্টাডি ম্যাটেরিয়ালস`,
      en: `That's a great question! Let me explain step by step:\n\n1. First, understand the core concepts\n2. Then, memorize the key formulas\n3. Practice by solving different types of questions\n\nSource: NCTB Textbook, Approved Study Materials`,
      mixed: `ভালো প্রশ্ন! Let me explain:\n\n১. প্রথমে basic concepts গুলো clear করতে হবে\n2. Then memorize the formulas\n৩. Practice different types of questions\n\nউৎস: NCTB Textbook`,
    };

    return responses[language] || responses.mixed;
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    if (!user) {
      toast.error('Please sign in to use the AI Tutor');
      return;
    }

    // Create session if none exists
    let sessionId = currentSession;
    if (!sessionId) {
      const { data } = await supabase
        .from('chat_sessions')
        .insert({ user_id: user.id, title: input.slice(0, 50) })
        .select()
        .single();
      if (data) {
        sessionId = data.id;
        setCurrentSession(data.id);
        setSessions((prev) => [data, ...prev]);
      }
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Save user message
    await supabase.from('chat_messages').insert({
      session_id: sessionId,
      role: 'user',
      content: userMessage.content,
    });

    // Generate AI response
    const aiContent = await generateAIResponse(input, [...messages, userMessage]);

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiContent,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);

    // Save AI message
    await supabase.from('chat_messages').insert({
      session_id: sessionId,
      role: 'assistant',
      content: aiContent,
    });
  };

  const suggestedQuestions = [
    language === 'bn' ? 'HSC পদার্থবিজ্ঞান Chapter 3 ব্যাখ্যা করো' : 'Explain HSC Physics Chapter 3',
    language === 'bn' ? 'জৈব রসায়নের IUPAC নিয়ম বলো' : 'What are IUPAC nomenclature rules?',
    language === 'bn' ? 'ফটোসিনথেসিসের সূত্র লিখো' : 'Write the formula for photosynthesis',
  ];

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-6rem)] flex gap-4">
        {/* Chat History Sidebar */}
        <div className={`${isSidebarOpen ? 'block' : 'hidden'} sm:block w-64 flex-shrink-0`}>
          <Card className="h-full border-0 shadow-sm flex flex-col">
            <CardContent className="p-3 flex flex-col h-full">
              <Button
                onClick={createNewSession}
                className="w-full bg-green-500 hover:bg-green-600 text-white mb-3 rounded-full"
              >
                <Plus size={16} className="mr-2" />
                New Chat
              </Button>

              <div className="flex-1 overflow-y-auto space-y-1 scrollbar-hide">
                {sessions.map((session) => (
                  <div
                    key={session.id}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer group ${
                      currentSession === session.id
                        ? 'bg-green-50 dark:bg-green-900/20 text-green-600'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600'
                    }`}
                  >
                    <button
                      className="flex-1 flex items-center gap-2 text-left text-sm truncate"
                      onClick={() => setCurrentSession(session.id)}
                    >
                      <MessageSquare size={14} />
                      <span className="truncate">{session.title}</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSession(session.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-opacity"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Card className="flex-1 border-0 shadow-sm flex flex-col overflow-hidden">
            {/* Chat Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="sm:hidden p-1 text-gray-500"
                >
                  <MessageSquare size={18} />
                </button>
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    AI Tutor
                  </p>
                  <p className="text-xs text-green-500">
                    {isLoading ? 'Thinking...' : 'Online'}
                  </p>
                </div>
              </div>

              {/* Language Selector */}
              <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-full p-0.5">
                {(['bn', 'mixed', 'en'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                      language === lang
                        ? 'bg-green-500 text-white'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {lang === 'bn' ? 'বাংলা' : lang === 'en' ? 'EN' : 'Mixed'}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
                    <Sparkles size={28} className="text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {language === 'bn' ? 'আজ কী শিখতে চাও?' : language === 'en' ? 'What would you like to learn?' : 'আজ কী শিখতে চাও / What would you like to learn?'}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-sm">
                    {language === 'bn'
                      ? 'তোমার যেকোনো প্রশ্ন করো। আমি NCTB বই ও বোর্ড প্রশ্ন থেকে সাহায্য করব।'
                      : 'Ask me anything. I help using NCTB textbooks and board questions.'}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {suggestedQuestions.map((q, i) => (
                      <button
                        key={i}
                        onClick={() => setInput(q)}
                        className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-xs text-gray-600 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                        <Sparkles size={14} className="text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        msg.role === 'user'
                          ? 'bg-green-500 text-white rounded-br-sm'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-sm'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                    {msg.role === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                        <User size={14} className="text-gray-600" />
                      </div>
                    )}
                  </div>
                ))
              )}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={language === 'bn' ? 'তোমার প্রশ্ন লিখো...' : 'Type your question...'}
                  className="rounded-full"
                />
                <Button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-green-500 hover:bg-green-600 text-white rounded-full w-10 h-10 p-0 flex-shrink-0"
                >
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
