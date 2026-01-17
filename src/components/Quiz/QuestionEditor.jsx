import React from 'react';
import { Trash2, Plus, X, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';

export const QuestionEditor = ({ question, index, onChange, onDelete, errors = {} }) => {
    const handleTypeChange = (type) => {
        const newOptions = type === 'boolean'
            ? [
                { id: 'true', text: 'True' },
                { id: 'false', text: 'False' }
            ]
            : [{ id: crypto.randomUUID(), text: '' }, { id: crypto.randomUUID(), text: '' }]; // Default 2 options for MCQ

        onChange({
            ...question,
            type,
            options: newOptions,
            correctAnswer: '' // Reset correct answer
        });
    };

    const handleOptionChange = (optId, text) => {
        const newOptions = question.options.map(o =>
            o.id === optId ? { ...o, text } : o
        );
        onChange({ ...question, options: newOptions });
    };

    const addOption = () => {
        onChange({
            ...question,
            options: [
                ...question.options,
                { id: crypto.randomUUID(), text: '' }
            ]
        });
    };

    const removeOption = (optId) => {
        if (question.options.length <= 2) return;
        const newOptions = question.options.filter(o => o.id !== optId);
        // If we removed the correct answer, reset it
        const newCorrect = question.correctAnswer === optId ? '' : question.correctAnswer;
        onChange({
            ...question,
            options: newOptions,
            correctAnswer: newCorrect
        });
    };

    return (
        <Card className="relative group transition-all duration-200 hover:shadow-md border-slate-200">
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                    variant="ghost"
                    onClick={onDelete}
                    className="text-slate-400 hover:text-red-500"
                    title="Delete Question"
                >
                    <Trash2 className="w-5 h-5" />
                </Button>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between pr-12">
                    <h3 className="text-lg font-semibold text-slate-700">Question {index + 1}</h3>

                    <div className="flex bg-slate-100 rounded-lg p-1">
                        <button
                            onClick={() => handleTypeChange('mcq')}
                            className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${question.type === 'mcq' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            Multiple Choice
                        </button>
                        <button
                            onClick={() => handleTypeChange('boolean')}
                            className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${question.type === 'boolean' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            True / False
                        </button>
                    </div>
                </div>

                <Input
                    placeholder="Enter the question text here..."
                    value={question.text}
                    onChange={(e) => onChange({ ...question, text: e.target.value })}
                    className="text-lg font-medium"
                    error={errors.text}
                />

                <div className="space-y-3 mt-4">
                    <p className="text-sm font-medium text-slate-500">
                        Answer Options <span className="text-slate-400 font-normal">(Select the correct answer)</span>
                    </p>

                    {question.options.map((option, i) => (
                        <div key={option.id} className="flex items-center gap-3 group/option">
                            <button
                                onClick={() => onChange({ ...question, correctAnswer: option.id })}
                                className={`p-1 rounded-full border-2 transition-all ${question.correctAnswer === option.id
                                        ? 'border-green-500 bg-green-50 text-green-600'
                                        : 'border-slate-300 text-transparent hover:border-slate-400'
                                    }`}
                                title="Mark as correct answer"
                            >
                                <CheckCircle2 className={`w-5 h-5 ${question.correctAnswer === option.id ? 'scale-100' : 'scale-0'} transition-transform`} />
                            </button>

                            <div className="flex-1">
                                {question.type === 'boolean' ? (
                                    <div className={`px-4 py-2 rounded-lg border bg-slate-50 font-medium ${question.correctAnswer === option.id ? 'border-green-200 bg-green-50 text-green-700' : 'border-slate-200 text-slate-600'
                                        }`}>
                                        {option.text}
                                    </div>
                                ) : (
                                    <Input
                                        value={option.text}
                                        onChange={(e) => handleOptionChange(option.id, e.target.value)}
                                        placeholder={`Option ${i + 1}`}
                                        className={question.correctAnswer === option.id ? 'border-green-200 bg-green-50' : ''}
                                    />
                                )}
                            </div>

                            {question.type === 'mcq' && question.options.length > 2 && (
                                <button
                                    onClick={() => removeOption(option.id)}
                                    className="opacity-0 group-hover/option:opacity-100 text-slate-400 hover:text-red-500 transition-opacity"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            )}
                        </div>
                    ))}

                    {question.type === 'mcq' && (
                        <Button
                            variant="ghost"
                            onClick={addOption}
                            className="text-blue-600 hover:bg-blue-50 mt-2 pl-2"
                        >
                            <Plus className="w-4 h-4 mr-2" /> Add Option
                        </Button>
                    )}

                    {errors.correctAnswer && (
                        <p className="text-sm text-red-500 mt-2">{errors.correctAnswer}</p>
                    )}
                </div>
            </div>
        </Card>
    );
};
