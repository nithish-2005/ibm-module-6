# LMS Quiz Module Frontend Task

## Status
- [x] Initialize React Vite Project
- [x] Install Dependencies
- [x] Install & Configure Tailwind CSS
- [x] Project Structure Setup
- [x] Implement UI Components (Button, Card, Input)
- [x] Implement Mock Data Service
- [x] Implement Quiz Creation (Trainer)
- [x] Implement Quiz Attempt (Learner)
- [x] Implement Evaluation Logic
- [x] Polish & Final Review
- [x] Backend Integration Readiness

## Project Overview
- **Tech Stack**: React, Vite, Tailwind CSS, LocalStorage
- **Role Modes**: Trainer (Create), Learner (Attempt)
- **Features**: 
  - Dynamic Quiz Creation
  - MCQ & True/False Support
  - Auto-scoring & Instant Feedback
  - Responsive & Premium Design
  - **Ready for API**: Easily switch between mock data and real backend using `.env`.

## Backend Connection
To connect to the real backend:
1. Open `.env` file.
2. Set `VITE_USE_MOCK_DATA=false`.
3. Set `VITE_API_URL` to your backend endpoint (e.g. `http://localhost:5000/api`).
4. Ensure backend supports endpoints defined in `src/services/apiQuizService.js`.
