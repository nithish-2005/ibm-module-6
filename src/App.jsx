import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Auth Components
// Auth - Removed
// import { Login } from './components/Auth/Login';
// import { RoleGuard } from './components/Auth/RoleGuard';

// Pages
import { Home } from './pages/Home';
import { TrainerDashboard } from './pages/Trainer/TrainerDashboard';
import { LearnerDashboard } from './pages/Learner/LearnerDashboard';
import { CreateQuiz } from './pages/Trainer/CreateQuiz';
import { AttemptQuiz } from './pages/Learner/AttemptQuiz';

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Unified Dashboard */}
        {/* Unified Dashboard moved to separate role routes */}
        <Route path="/trainer" element={<TrainerDashboard />} />
        <Route path="/learner" element={<LearnerDashboard />} />

        {/* Quiz Actions */}
        <Route path="/create-quiz" element={<CreateQuiz />} />
        <Route path="/edit-quiz/:id" element={<CreateQuiz />} />
        <Route path="/attempt/:id" element={<AttemptQuiz />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
