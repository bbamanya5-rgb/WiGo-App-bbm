import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Home, Clock, User } from 'lucide-react';

// Import pages
import HomePage from './pages/HomePage';
import AddressInputPage from './pages/AddressInputPage';
import ConfirmationPage from './pages/ConfirmationPage';
import ActivityPage from './pages/ActivityPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide nav on certain pages
  const hideNavOn = ['/address', '/confirmation', '/settings'];
  if (hideNavOn.includes(location.pathname)) return null;

  return (
    <div className="fixed bottom-0 w-full max-w-md bg-black pb-8 pt-4 px-6 border-t border-w-gray z-50">
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate('/')}
          className={`flex flex-col items-center gap-1 ${location.pathname === '/' ? 'text-w-red' : 'text-w-text-gray'}`}
        >
          <Home size={24} />
        </button>
        <button
          onClick={() => navigate('/activity')}
          className={`flex flex-col items-center gap-1 ${location.pathname === '/activity' ? 'text-w-red' : 'text-w-text-gray'}`}
        >
          <Clock size={24} />
        </button>
        <button
          onClick={() => navigate('/profile')}
          className={`flex flex-col items-center gap-1 ${location.pathname === '/profile' ? 'text-w-red' : 'text-w-text-gray'}`}
        >
          <User size={24} />
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-w-dark text-white flex justify-center pb-24 relative overflow-x-hidden">
        {/* Mobile Container wrapper */}
        <div className="w-full max-w-md relative min-h-screen">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/address" element={<AddressInputPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
          <BottomNav />
        </div>
      </div>
    </Router>
  );
}

export default App;
