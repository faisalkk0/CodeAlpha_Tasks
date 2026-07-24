import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { FitnessProvider } from './context/FitnessContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AddActivity from './pages/AddActivity';
import History from './pages/History';
import Analytics from './pages/Analytics';
import Goals from './pages/Goals';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function AppToaster() {
  const { isDark } = useTheme();
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          borderRadius: '14px',
          background: isDark ? '#1e293b' : '#fff',
          color: isDark ? '#f1f5f9' : '#0f172a',
          boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
        },
        success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
      }}
    />
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <FitnessProvider>
        <BrowserRouter>
          <AppToaster />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="add-activity" element={<AddActivity />} />
              <Route path="history" element={<History />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="goals" element={<Goals />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FitnessProvider>
    </ThemeProvider>
  );
}
