import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, ArrowLeft, Trophy, Clock } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { quizService } from '../../services/quizService';
import { useNavigate, useParams } from 'react-router-dom';
import confetti from 'canvas-confetti';

export const AttemptQuiz = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const quizId = id;

    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState({}); // { questionId: optionId }
    const [result, setResult] = useState(null);
    const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds

    useEffect(() => {
        if (!quiz || result) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit(true); // Auto submit
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [quiz, result]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    useEffect(() => {
        const loadQuiz = async () => {
            const q = await quizService.getQuizById(quizId);
            setQuiz(q);
        };
        loadQuiz();
    }, [quizId]);

    if (!quiz) return <div className="text-center py-20 text-slate-500">Loading Quiz...</div>;

    const handleSelectOption = (questionId, optionId) => {
        if (result) return; // Prevent changing after submit
        setAnswers(prev => ({
            ...prev,
            [questionId]: optionId
        }));
    };

    const handleSubmit = async (autoSubmit = false) => {
        if (!autoSubmit && Object.keys(answers).length < quiz.questions.length) {
            if (!confirm("You haven't answered all questions. Submit anyway?")) return;
        }

        try {
            const evaluation = await quizService.evaluateQuiz(quizId, answers);
            setResult(evaluation);

            if (evaluation.isPassed) {
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            }
        } catch (error) {
            console.error("Evaluation failed", error);
            alert("Failed to submit quiz. Please try again.");
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="max-w-3xl mx-auto pb-20 space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate('/learner/quiz')}
                    className="flex items-center text-slate-500 hover:text-slate-700 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </button>

                {!result && (
                    <div className={`flex items-center gap-2 font-mono text-lg font-bold px-4 py-2 rounded-lg ${timeLeft < 60 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-blue-50 text-blue-700'}`}>
                        <Clock className="w-5 h-5" />
                        {formatTime(timeLeft)}
                    </div>
                )}
            </div>

            {result && (
                <Card className={`text-center py-8 border-t-4 ${result.isPassed ? 'border-t-green-500' : 'border-t-red-500'} animate-fade-in-up`}>
                    <div className="mb-4 inline-flex items-center justify-center p-4 rounded-full bg-slate-50">
                        {result.isPassed ? (
                            <Trophy className="w-12 h-12 text-yellow-500" />
                        ) : (
                            <AlertCircle className="w-12 h-12 text-red-500" />
                        )}
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">
                        {result.isPassed ? 'Congratulations! Passed' : 'Assessment Failed'}
                    </h2>
                    <p className="text-slate-500 mb-6">
                        You scored <span className="font-bold text-slate-900">{result.score.toFixed(0)}%</span>.
                        Passing score is {result.passingPercentage}%.
                    </p>
                    <div className="flex justify-center gap-4 text-sm font-medium">
                        <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg">
                            {result.correctCount} Correct
                        </div>
                        <div className="bg-red-50 text-red-700 px-4 py-2 rounded-lg">
                            {result.totalQuestions - result.correctCount} Incorrect
                        </div>
                    </div>
                </Card>
            )}

            {/* Quiz Info */}
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-slate-900">{quiz.title}</h1>
                <p className="text-lg text-slate-600">{quiz.description}</p>
                <div className="flex gap-2">
                    <Badge>Passing: {quiz.passingPercentage}%</Badge>
                    <Badge variant="neutral">{quiz.questions.length} Questions</Badge>
                </div>
            </div>

            {/* Questions List */}
            <div className="space-y-6">
                {quiz.questions.map((q, i) => {
                    const isCorrect = result?.details.find(d => d.questionId === q.id)?.isCorrect;
                    const showResult = !!result;

                    return (
                        <Card
                            key={q.id}
                            className={`transition-all ${showResult
                                ? isCorrect
                                    ? 'ring-2 ring-green-100 bg-green-50/20'
                                    : 'ring-2 ring-red-100 bg-red-50/20'
                                : ''
                                }`}
                        >
                            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex gap-3">
                                <span className="text-slate-400">{i + 1}.</span> {q.text}
                                {showResult && (
                                    isCorrect
                                        ? <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                                        : <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                                )}
                            </h3>

                            <div className="space-y-3">
                                {q.options.map((opt) => {
                                    const isSelected = answers[q.id] === opt.id;
                                    const isCorrectAnswer = q.correctAnswer === opt.id;

                                    let optionStyle = "border-slate-200 hover:bg-slate-50 cursor-pointer";
                                    if (isSelected) optionStyle = "border-blue-500 bg-blue-50 text-blue-700 shadow-sm";

                                    if (showResult) {
                                        if (isCorrectAnswer) optionStyle = "border-green-500 bg-green-100 text-green-800";
                                        else if (isSelected && !isCorrectAnswer) optionStyle = "border-red-500 bg-red-100 text-red-800";
                                        else optionStyle = "border-slate-100 text-slate-400 opacity-60";
                                    }

                                    return (
                                        <div
                                            key={opt.id}
                                            onClick={() => !showResult && handleSelectOption(q.id, opt.id)}
                                            className={`p-4 rounded-lg border flex items-center gap-3 transition-all ${optionStyle}`}
                                        >
                                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected || (showResult && isCorrectAnswer)
                                                ? 'border-current'
                                                : 'border-slate-300'
                                                }`}>
                                                {(isSelected || (showResult && isCorrectAnswer)) && (
                                                    <div className="w-2.5 h-2.5 rounded-full bg-current" />
                                                )}
                                            </div>
                                            <span className="font-medium">{opt.text}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            {showResult && !isCorrect && (
                                <p className="mt-4 text-sm text-slate-500">
                                    Correct Answer: <span className="font-semibold text-slate-700">
                                        {q.options.find(o => o.id === q.correctAnswer)?.text}
                                    </span>
                                </p>
                            )}
                        </Card>
                    );
                })}
            </div>

            {!result && (
                <div className="sticky bottom-4">
                    <Button
                        onClick={() => handleSubmit(false)}
                        className="w-full py-4 text-lg shadow-xl shadow-blue-500/20"
                    >
                        Submit Quiz
                    </Button>
                </div>
            )}
        </div>
    );
};
