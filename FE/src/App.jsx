import { BrowserRouter as Router , Routes, Route, Navigate } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import { login , userdata} from './slices/authSlice';
import { use, useEffect } from 'react';
import LoginPage from './pages/Auth/LoginPage';
import DashboradPage from './pages/dashboard/DashboradPage';
import RegisterPage from './pages/Auth/RegisterPage';
import AppLayout from './components/layout/AppLayout';
import DocumentDetailPage from './pages/documents/documentDeatilPage';
import DocumentListPage from './pages/documents/documentListPage';
import QuizTake from './pages/quizzes/quizTake';
import QuizResultPage from './pages/Quizzes/quizResult';

function App() {
const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
const loading = useSelector((state) => state.auth.loading); 

console.log('isAuthenticated:', isAuthenticated);

const dispatch = useDispatch();

if (loading) {
  return <div>Loading...</div>;
}


const checkAuthStatus = async () => {

try {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');

  if (token && user) {
    dispatch(userdata(JSON.parse(user)));
  }
} catch (error) {
  console.log('Error checking authentication status:', error);
}

}


useEffect(() => {
  checkAuthStatus();
}, []);

return (
   <Router>
      <Routes>
        <Route path="/" 
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login"  replace/>} />
        <Route path="/home" element={<h1>Home Page</h1>} />
      <Route path="/dashboard" element={isAuthenticated ? <AppLayout><DashboradPage /></AppLayout> : <Navigate to="/login" />} />
      <Route
        path="/documents/:id"
        element={
          isAuthenticated ? (
            <AppLayout>
              <DocumentDetailPage />
            </AppLayout>
          ) : (
            <Navigate to="/login" />
          ) 
        }
      />
        <Route path="/login" element={<LoginPage />} />
      <Route path="/Register" element={<RegisterPage />} />
      <Route path="/documents" element={isAuthenticated ? <AppLayout><DocumentListPage /></AppLayout> : <Navigate to="/login" />} />
      <Route path="/quizzes/:quizId" element={isAuthenticated ? <AppLayout><QuizTake /></AppLayout> : <Navigate to="/login" />} />
      <Route path="/quizzes/:quizId/results" element={isAuthenticated ? <AppLayout><QuizResultPage /></AppLayout> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  )
}

export default App
