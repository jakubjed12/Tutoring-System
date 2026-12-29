import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import Navbar from './components/Navbar.jsx';
import StudentLessonsPage from './pages/StudentLessonsPage.jsx';
import './index.css'
import StudentDashboard from './components/StudentDashboard.jsx';
import TutorDashboard from './components/TutorDashboard.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import { getAuthUser } from './services/auth.js';

 const HomeRedirect = () => {
      const user = getAuthUser();
      if (user === null){
        return <Navigate to="/login" replace/>
      }else if(user.role === "STUDENT"){
        return <Navigate to="/student" replace/>
      }else{
        return <Navigate to="/tutor" replace/>
      }
  }

function Layout() {
  const location = useLocation();
  const hideNavbar = ['/login', '/register', '/'].includes(location.pathname);

  return (
    <>
     {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/student" element={
          <ProtectedRoute>
            <StudentDashboard />
          </ProtectedRoute>
        } />
        <Route path="/tutor" element={
          <ProtectedRoute>
            <TutorDashboard />
          </ProtectedRoute>
        } />
        <Route path="/my-lessons" element={
          <ProtectedRoute>
            <StudentLessonsPage />
          </ProtectedRoute>
        } />
        <Route path="/ustawienia" element={
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        }
        />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
          } />
          
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App