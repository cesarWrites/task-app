import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider, ProtectedRoute } from './auth'
import AuthPage from './pages/AuthPage'
import ListsPage from './pages/ListsPage'
import ListPage from './pages/ListPage'
import './index.css';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<ListsPage />} />
            <Route path="/lists/:id" element={<ListPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}