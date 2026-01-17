const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const apiQuizService = {
    getAllQuizzes: async () => {
        const response = await fetch(`${API_URL}/quizzes`);
        if (!response.ok) throw new Error('Failed to fetch quizzes');
        return response.json();
    },

    getQuizById: async (id) => {
        const response = await fetch(`${API_URL}/quizzes/${id}`);
        if (!response.ok) throw new Error('Failed to fetch quiz');
        return response.json();
    },

    saveQuiz: async (quizData) => {
        const response = await fetch(`${API_URL}/quizzes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(quizData),
        });
        if (!response.ok) throw new Error('Failed to save quiz');
        return response.json();
    },

    updateQuiz: async (id, quizData) => {
        const response = await fetch(`${API_URL}/quizzes/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(quizData),
        });
        if (!response.ok) throw new Error('Failed to update quiz');
        return response.json();
    },

    evaluateQuiz: async (quizId, learnerAnswers) => {
        const response = await fetch(`${API_URL}/quizzes/${quizId}/attempt`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ answers: learnerAnswers }),
        });
        if (!response.ok) throw new Error('Failed to submit attempt');
        return response.json();
    },

    deleteQuiz: async (id) => {
        const response = await fetch(`${API_URL}/quizzes/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete quiz');
        return true;
    }
};
