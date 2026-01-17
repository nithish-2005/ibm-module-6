import { localQuizService } from './localQuizService';
import { apiQuizService } from './apiQuizService';

// To switch to backend:
// 1. Set VITE_USE_MOCK_DATA=false in .env
// 2. Set VITE_API_URL=http://your-backend-api.com in .env

const useMock = import.meta.env.VITE_USE_MOCK_DATA !== 'false';

export const quizService = useMock ? localQuizService : apiQuizService;
