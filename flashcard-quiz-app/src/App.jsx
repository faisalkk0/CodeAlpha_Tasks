import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Study from './pages/Study'
import ManageCards from './pages/ManageCards'
import Statistics from './pages/Statistics'
import Settings from './pages/Settings'
import { ThemeProvider } from './context/ThemeContext'
import { FlashcardProvider } from './context/FlashcardContext'

/**
 * Root application — providers, routing, and toast notifications.
 */
export default function App() {
  return (
    <ThemeProvider>
      <FlashcardProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="study" element={<Study />} />
              <Route path="manage" element={<ManageCards />} />
              <Route path="statistics" element={<Statistics />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 2800,
            className:
              'rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-800 shadow-lg dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100',
          }}
        />
      </FlashcardProvider>
    </ThemeProvider>
  )
}
