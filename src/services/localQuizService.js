const STORAGE_KEY = 'lms_quizzes';

export const localQuizService = {
    // Get all quizzes
    getAllQuizzes: async () => {
        const quizzes = localStorage.getItem(STORAGE_KEY);
        return quizzes ? JSON.parse(quizzes) : [];
    },

    // Get single quiz by ID
    getQuizById: async (id) => {
        const quizzes = await localQuizService.getAllQuizzes();
        return quizzes.find(q => q.id === id);
    },

    // Save a new quiz
    saveQuiz: async (quizData) => {
        const quizzes = await localQuizService.getAllQuizzes();
        const newQuiz = {
            ...quizData,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            questions: quizData.questions.map(q => ({
                ...q,
                id: crypto.randomUUID()
            }))
        };
        quizzes.push(newQuiz);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(quizzes));
        return newQuiz;
    },

    updateQuiz: async (id, quizData) => {
        const quizzes = await localQuizService.getAllQuizzes();
        const index = quizzes.findIndex(q => q.id === id);
        if (index === -1) throw new Error("Quiz not found");

        const updatedQuiz = {
            ...quizzes[index],
            ...quizData,
            updatedAt: new Date().toISOString(),
            // Persist original question IDs if possible, or simple override for now
            questions: quizData.questions.map(q => ({
                ...q,
                id: q.id || crypto.randomUUID()
            }))
        };

        quizzes[index] = updatedQuiz;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(quizzes));
        return updatedQuiz;
    },

    // Evaluate quiz attempt
    evaluateQuiz: async (quizId, learnerAnswers) => {
        // learnerAnswers: { [questionId]: selectedOptionId }
        const quiz = await localQuizService.getQuizById(quizId);
        if (!quiz) throw new Error("Quiz not found");

        let correctCount = 0;
        const totalQuestions = quiz.questions.length;

        const results = quiz.questions.map(q => {
            const learnerAnswer = learnerAnswers[q.id];
            const isCorrect = learnerAnswer === q.correctAnswer;
            if (isCorrect) correctCount++;
            return {
                questionId: q.id,
                isCorrect,
                correctAnswer: q.correctAnswer,
                learnerAnswer
            };
        });

        const scorePercentage = (correctCount / totalQuestions) * 100;
        const isPassed = scorePercentage >= quiz.passingPercentage;

        return {
            quizId,
            score: scorePercentage,
            totalQuestions,
            correctCount,
            isPassed,
            passingPercentage: quiz.passingPercentage,
            details: results
        };
    },

    deleteQuiz: async (id) => {
        const quizzes = await localQuizService.getAllQuizzes();
        const filteredQuizzes = quizzes.filter(q => q.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredQuizzes));
        return true;
    }
};
