import React from 'react';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';

export const Unauthorized = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-red-50 p-6">
            <div className="max-w-md w-full text-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldAlert className="w-10 h-10 text-red-600" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Access Denied</h1>
                <p className="text-slate-500 mb-8">
                    You do not have permission to view this page. Please contact your administrator if you believe this is an mistake.
                </p>
                <Button onClick={() => navigate('/')} className="gap-2 bg-red-600 hover:bg-red-700">
                    <ArrowLeft className="w-4 h-4" /> Return to Home
                </Button>
            </div>
        </div>
    );
};
