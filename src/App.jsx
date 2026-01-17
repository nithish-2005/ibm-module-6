import React, { useState, useEffect } from 'react';
import { PenTool, GraduationCap, Plus, PlayCircle, BookOpen, ChevronRight, Trash2, Pencil, LogOut, User } from 'lucide-react';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Badge } from './components/ui/Badge';
// Pages
import { CreateQuiz } from './pages/Trainer/CreateQuiz';
import { AttemptQuiz } from './pages/Learner/AttemptQuiz';
import { quizService } from './services/quizService';

function App() {
  const [view, setView] = useState('home'); // home, trainer, learner, create, attempt
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuizId, setSelectedQuizId] = useState(null);
  const [editingQuiz, setEditingQuiz] = useState(null);


  // Load quizzes whenever we return to a dashboard view
  // Load quizzes whenever we return to a dashboard view
  useEffect(() => {
    if (view === 'trainer' || view === 'learner') {
      const loadQuizzes = async () => {
        try {
          const data = await quizService.getAllQuizzes();
          setQuizzes(data);
        } catch (error) {
          console.error("Failed to load quizzes:", error);
        }
      };
      loadQuizzes();
    }
  }, [view]);

  const handleCreateQuiz = () => {
    setEditingQuiz(null);
    setView('create');
  };

  const handleEditQuiz = (quiz) => {
    setEditingQuiz(quiz);
    setView('create');
  };

  const handleAttemptQuiz = (id) => {
    setSelectedQuizId(id);
    setView('attempt');
  };

  const handleDeleteQuiz = async (id) => {
    if (!confirm("Are you sure you want to delete this quiz? This action cannot be undone.")) return;

    try {
      await quizService.deleteQuiz(id);
      setQuizzes(quizzes.filter(q => q.id !== id));
    } catch (error) {
      console.error("Failed to delete quiz:", error);
      alert("Failed to delete quiz.");
    }
  };

  const renderHome = () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">LMS Assessment Module</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Experience the seamless flow of creating and attempting quizzes with instant evaluation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Trainer Card */}
          <button
            onClick={() => setView('trainer')}
            className="group relative overflow-hidden bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-200 transition-all text-left"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <PenTool className="w-32 h-32 text-blue-600" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <PenTool className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Trainer Portal</h2>
              <p className="text-slate-500 mb-6">Create and manage assessments. Define passing criteria and manage question banks.</p>
              <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                Enter as Trainer <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </button>

          {/* Learner Card */}
          <button
            onClick={() => setView('learner')}
            className="group relative overflow-hidden bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-green-200 transition-all text-left"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <GraduationCap className="w-32 h-32 text-green-600" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Learner Portal</h2>
              <p className="text-slate-500 mb-6">Attempt assigned quizzes and get instant feedback on your performance.</p>
              <div className="flex items-center text-green-600 font-semibold group-hover:translate-x-2 transition-transform">
                Enter as Learner <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );

  const renderDashboard = (role) => (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => setView('home')} className="mb-2 pl-0 hover:bg-transparent">
                ← Back
              </Button>
              <Badge className="mb-2 uppercase tracking-wider font-bold">
                {role} Portal
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-slate-900">
              {role === 'trainer' ? 'Trainer Dashboard' : 'My Assessments'}
            </h1>
            <p className="text-slate-500">
              {role === 'trainer' ? 'Manage your quizzes and assessments.' : 'Select a quiz to start learning.'}
            </p>
          </div>
          {role === 'trainer' && (
            <Button onClick={handleCreateQuiz} className="gap-2 shadow-lg shadow-blue-500/30">
              <Plus className="w-4 h-4" /> Create Assessment
            </Button>
          )}
        </div>

        <div className="grid gap-4">
          {quizzes.length === 0 ? (
            <Card className="py-12 text-center bg-slate-50/50 border-dashed">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-1">No quizzes available</h3>
              <p className="text-slate-500">
                {role === 'trainer' ? 'Create your first quiz to get started.' : 'Check back later for assigned assessments.'}
              </p>
            </Card>
          ) : (
            quizzes.map(quiz => (
              <Card key={quiz.id} className="group hover:border-blue-200 transition-all flex items-center justify-between p-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
                    {quiz.title}
                  </h3>
                  <p className="text-slate-500 mb-3">{quiz.description || "No description provided."}</p>
                  <div className="flex gap-3">
                    <Badge variant="neutral">{quiz.questions.length} Questions</Badge>
                    <Badge variant="primary">Pass: {quiz.passingPercentage}%</Badge>
                    {quiz.courseName && <Badge variant="warning" className="bg-amber-100 text-amber-800 border-amber-200">{quiz.courseName}</Badge>}
                  </div>
                </div>

                {role === 'learner' && (
                  <Button onClick={() => handleAttemptQuiz(quiz.id)} className="gap-2 group">
                    Start Quiz <PlayCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </Button>
                )}
                {role === 'trainer' && (
                  <div className="flex items-center gap-2">
                    <div className="text-sm text-slate-400 font-medium mr-2">
                      Created on {new Date(quiz.createdAt).toLocaleDateString()}
                    </div>
                    <Button
                      variant="ghost"
                      onClick={() => handleEditQuiz(quiz)}
                      className="text-slate-400 hover:text-blue-600 hover:bg-blue-50 p-2 group"
                      title="Edit Quiz"
                    >
                      <Pencil className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => handleDeleteQuiz(quiz.id)}
                      className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-2 group"
                      title="Delete Quiz"
                    >
                      <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </Button>
                  </div>
                )}
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );

  if (view === 'create') return <div className="min-h-screen bg-slate-50 p-6"><CreateQuiz onBack={() => setView('trainer')} initialData={editingQuiz} /></div>;
  if (view === 'attempt') return <div className="min-h-screen bg-slate-50 p-6"><AttemptQuiz quizId={selectedQuizId} onBack={() => setView('learner')} /></div>;
  if (view === 'trainer' || view === 'learner') return renderDashboard(view);

  return renderHome();
}

export default App;
