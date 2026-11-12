import { BrowserRouter, Routes, Route} from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import Navbar from './components/Navbar.jsx';
import StudentLessonsPage from './pages/StudentLessonsPage.jsx';


function App() {
 return(
  <BrowserRouter>
  <Navbar />
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
        }/>
        <Route path="/my-lessons" element={<ProtectedRoute><StudentLessonsPage /></ProtectedRoute>}/>
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  </BrowserRouter>
 );
}

export default App
