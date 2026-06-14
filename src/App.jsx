import { CommandPalette } from './components/CommandPalette';
import { CommandPalette } from './components/CommandPalette';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CommandPalette } from './components/CommandPalette';

// Mock layout sections for verification routing
const Placeholder = ({ name }) => (
  <div className="flex h-screen w-screen items-center justify-center bg-stone-50 text-stone-800 dark:bg-stone-900 dark:text-stone-100">
    <h1 className="text-2xl font-bold">{name} View (Press Ctrl + K)</h1>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Placeholder name="Dashboard" />} />
        <Route path="/trust-center" element={<Placeholder name="Trust Center" />} />
        <Route path="/analyst-portal" element={<Placeholder name="Analyst Portal" />} />
        <Route path="/billing" element={<Placeholder name="Billing" />} />
      </Routes>
      <CommandPalette />
    </Router>
  );
}

export default App;


