import React, { useState, useEffect } from 'react';
import { PenTool, GraduationCap, Plus, PlayCircle, BookOpen, ChevronRight, Trash2, Pencil } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { quizService } from '../../services/quizService';
import { useNavigate } from 'react-router-dom';

export const LearnerDashboard = () => {
    const navigate = useNavigate();
    const [quizzes, setQuizzes] = useState([]);

    useEffect(() => {
        const loadQuizzes = async () => {
            try {
                const data = await quizService.getAllQuizzes();
                setQuizzes(data);
            } catch (error) {
                console.error("Failed to load quizzes:", error);
            }
        };
        loadQuizzes();
    }, []);

    const handleAttemptQuiz = (id) => {
        navigate(`/attempt/${id}`);
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            Learner Dashboard
                        </h1>
                        <p className="text-slate-500">
                            Select a quiz to start learning.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" onClick={() => navigate('/')} className="mb-2 pl-0 hover:bg-transparent">
                            ← Back
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4">
                    {quizzes.length === 0 ? (
                        <Card className="py-12 text-center bg-slate-50/50 border-dashed">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <BookOpen className="w-8 h-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-900 mb-1">No quizzes available</h3>
                            <p className="text-slate-500">
                                Check back later for assigned assessments.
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

                                <div className="flex items-center gap-4">
                                    <Button onClick={() => handleAttemptQuiz(quiz.id)} className="gap-2 group">
                                        Start Quiz <PlayCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                    </Button>
                                </div>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
