import './App.css';
import { BrowserRouter, Route, Routes, Navigate, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import Services from './pages/Services/Services';
import Navbar from './components/Navbar';
import Attendance from './pages/Attendance/Attendance';
import MarkPresent from './components/MarkPresent';
import Loginpg from './pages/Loginpg';

function App() {
  return (
    <BrowserRouter>
      <MainRoutes />
    </BrowserRouter>
  );
}

function MainRoutes() {
  const location = useLocation();
  const isLoggedIn = !!localStorage.getItem("loggedInUser");
  const hideNavbarPaths = ["/login"];
  const shouldShowNavbar = isLoggedIn && !hideNavbarPaths.includes(location.pathname);

  return (
    <>
      {shouldShowNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={isLoggedIn ? <Home /> : <Navigate to="/login" />} />
        <Route path="/dashboard" element={isLoggedIn ? <Services /> : <Navigate to="/login" />} />
        <Route path="/attendance" element={isLoggedIn ? <Attendance /> : <Navigate to="/login" />} />
        <Route path="/add-student" element={isLoggedIn ? <MarkPresent /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Loginpg />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
