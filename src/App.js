import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import AllergyRecordsPage from './pages/AllergyRecordsPage';

// Context
import { AuthProvider } from './context/AuthContext';
import { ChatProvider } from './context/ChatContext';

// Background Components
import AllergenBackground from './components/AllergenBackground';

function App() {
  return (
    <AuthProvider>
      <ChatProvider>
        <Router>
          <div className="min-h-screen bg-dark-950 relative overflow-hidden">
            {/* Animated Background */}
            <AllergenBackground />
            
            {/* Main Content */}
            <div className="relative z-10">
              <Navbar />
              
              <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="min-h-screen"
              >
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/allergy-records" element={<AllergyRecordsPage />} />
                </Routes>
              </motion.main>
            </div>
          </div>
        </Router>
      </ChatProvider>
    </AuthProvider>
  );
}

export default App;

