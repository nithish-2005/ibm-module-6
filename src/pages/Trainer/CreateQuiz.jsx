import React, { useState } from 'react';
import { Plus, Save, ArrowLeft, Layout, Percent } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { QuestionEditor } from '../../components/Quiz/QuestionEditor';
import { quizService } from '../../services/quizService';
import { useNavigate, useLocation } from 'react-router-dom';

export const CreateQuiz = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const initialData = location.state?.quiz || null;

    const [title, setTitle] = useState(initialData?.title || '');
    const [courseId, setCourseId] = useState(initialData?.courseId || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [passingPercentage, setPassingPercentage] = useState(initialData?.passingPercentage || 60);
    const [questions, setQuestions] = useState(initialData?.questions || []);
    const [errors, setErrors] = useState({});

    // Mock Courses
    const courses = [
        { id: 'c1', name: 'Module 1: React Fundamentals' },
        { id: 'c2', name: 'Module 2: Advanced Hooks' },
        { id: 'c3', name: 'Module 3: State Management' },
        { id: 'c4', name: 'Module 4: Routing & Navigation' },
        { id: 'c5', name: 'Module 5: API Integration' },
        { id: 'c6', name: 'Module 6: Assessment & Quiz Management' }
    ];

    const addQuestion = () => {
        setQuestions([
            ...questions,
            {
                id: crypto.randomUUID(),
                type: 'mcq',
                text: '',
                options: [
                    { id: crypto.randomUUID(), text: '' },
                    { id: crypto.randomUUID(), text: '' }
                ],
                correctAnswer: ''
            }
        ]);
    };

    const updateQuestion = (index, updatedQuestion) => {
        const newQuestions = [...questions];
        newQuestions[index] = updatedQuestion;
        setQuestions(newQuestions);
    };

    const removeQuestion = (index) => {
        setQuestions(questions.filter((_, i) => i !== index));
    };

    const validate = () => {
        const newErrors = {};
        if (!courseId) newErrors.courseId = "Please select a course";
        if (!title.trim()) newErrors.title = "Quiz title is required";
        if (questions.length === 0) newErrors.questions = "Add at least one question";

        const questionErrors = {};
        let hasQuestionErrors = false;

        questions.forEach((q, i) => {
            const qErr = {};
            if (!q.text.trim()) qErr.text = "Question text required";
            if (!q.correctAnswer) qErr.correctAnswer = "Select a correct answer";

            if (q.type === 'mcq') {
                if (q.options.some(o => !o.text.trim())) qErr.options = "All options must have text";
            }

            if (Object.keys(qErr).length > 0) {
                questionErrors[i] = qErr;
                hasQuestionErrors = true;
            }
        });

        if (hasQuestionErrors) newErrors.questionErrors = questionErrors;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) {
            alert("Please fix the errors before saving.");
            return;
        }

        const quizData = {
            courseId,
            courseName: courses.find(c => c.id === courseId)?.name,
            title,
            description,
            passingPercentage: Number(passingPercentage),
            questions
        };

        try {
            if (initialData?.id) {
                await quizService.updateQuiz(initialData.id, quizData);
                alert("Quiz updated successfully!");
            } else {
                await quizService.saveQuiz(quizData);
                alert("Quiz saved successfully!");
            }
            navigate('/trainer/quizzes'); // Go back to dashboard/list
        } catch (error) {
            console.error("Failed to save quiz", error);
            alert("Failed to save quiz. Please try again.");
        }
    };

    return (
        <div className="max-w-4xl mx-auto pb-20">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <button
                        onClick={() => navigate('/trainer/quizzes')}
                        className="flex items-center text-slate-500 hover:text-slate-700 mb-2 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
                    </button>
                    <h1 className="text-3xl font-bold text-slate-900">{initialData ? 'Edit Quiz' : 'Create New Quiz'}</h1>
                    <p className="text-slate-500 mt-1">Design an assessment for your course module.</p>
                </div>
                <Button onClick={handleSave} className="gap-2">
                    <Save className="w-4 h-4" /> {initialData ? 'Update Quiz' : 'Save Quiz'}
                </Button>
            </div>

            <div className="space-y-8">
                {/* Quiz Setup Section */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                        <Layout className="w-5 h-5 text-blue-600" />
                        Basic Details
                    </h2>
                    <Card className="grid gap-6">
                        <Input
                            label="Quiz Title"
                            placeholder="e.g., Module 6 Assessment"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            error={errors.title}
                        />

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Course Module
                            </label>
                            <select
                                className={`w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none bg-white ${errors.courseId ? 'border-red-500 focus:ring-red-100' : ''}`}
                                value={courseId}
                                onChange={e => setCourseId(e.target.value)}
                            >
                                <option value="">Select a course...</option>
                                {courses.map(course => (
                                    <option key={course.id} value={course.id}>{course.name}</option>
                                ))}
                            </select>
                            {errors.courseId && <p className="mt-1 text-sm text-red-500">{errors.courseId}</p>}
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <Input
                                label="Description"
                                placeholder="Brief description of this quiz..."
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                            />
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Passing Percentage (%)
                                </label>
                                <div className="relative">
                                    <Input
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={passingPercentage}
                                        onChange={e => setPassingPercentage(e.target.value)}
                                    />
                                    <Percent className="absolute right-3 top-2.5 text-slate-400 w-4 h-4" />
                                </div>
                            </div>
                        </div>
                    </Card>
                </section>

                {/* Questions Section */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                            <div className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">?</div>
                            Questions ({questions.length})
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {questions.map((q, i) => (
                            <QuestionEditor
                                key={q.id}
                                index={i}
                                question={q}
                                onChange={(updated) => updateQuestion(i, updated)}
                                onDelete={() => removeQuestion(i)}
                                errors={errors.questionErrors?.[i]}
                            />
                        ))}

                        {questions.length === 0 && (
                            <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                                <p className="text-slate-500 mb-4">No questions added yet.</p>
                                <Button variant="outline" onClick={addQuestion}>
                                    Start Adding Questions
                                </Button>
                                {errors.questions && <p className="text-red-500 mt-2">{errors.questions}</p>}
                            </div>
                        )}
                    </div>

                    {questions.length > 0 && (
                        <Button variant="outline" onClick={addQuestion} className="w-full py-4 border-dashed border-2 hover:border-blue-500 hover:bg-blue-50 text-slate-500 hover:text-blue-600">
                            <Plus className="w-5 h-5 mr-2" /> Add Another Question
                        </Button>
                    )}
                </section>
            </div>
        </div>
    );
};
