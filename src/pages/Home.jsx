import React from 'react';
import { PenTool, GraduationCap, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Home = () => {
    const navigate = useNavigate();

    return (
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
                        onClick={() => navigate('/trainer')}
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
                        onClick={() => navigate('/learner')}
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
};
