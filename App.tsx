
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import FlashcardsPage from './pages/FlashcardsPage';
import NotesPage from './pages/NotesPage';
import DoubtSolverPage from './pages/DoubtSolverPage';
import CommunityPage from './pages/CommunityPage';
import ChatBotPage from './pages/ChatBotPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/chat-assistant" element={<ChatBotPage />} />
          <Route path="/flashcards" element={<FlashcardsPage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/doubt-solver" element={<DoubtSolverPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
