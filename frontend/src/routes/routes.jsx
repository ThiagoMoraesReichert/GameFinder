import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../pages/loginPage";
import { useAuth } from "../context/authContext";
import Home from "../pages/home"
import RegisterPage from "../pages/registerPage";
import { GameDetail } from "../pages/gameDetail";
import { GameListPage } from "../pages/gameListPage";

export default function AppRoutes() {

  function PrivateRoute({ children }) {
    const { user, loading } = useAuth();
      
    if (loading) {
      return <div>Carregando...</div>;
    }
  
    return user ? children : <Navigate to="/login" />;
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<Home />} />
      <Route path="/games/:id" element={<GameDetail />} />
      <Route path="/game-list" element={<PrivateRoute><GameListPage/></PrivateRoute>}/>
    </Routes>
  );
}