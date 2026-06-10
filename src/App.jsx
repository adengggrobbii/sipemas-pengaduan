import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import LoadingScreen from "./components/LoadingScreen";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import { useAuth } from "./context/AuthContext";

function AdminRouteGuard({ children }) {
  const { admin } = useAuth();
  return admin ? children : <Navigate to="/admin/login" replace />;
}

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <AuthProvider>
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      {!loading && (
        <Router>
          <Routes>
            <Route path="/"            element={<Home />} />
            <Route path="/login"       element={<LoginPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin"       element={<AdminRouteGuard><AdminDashboard /></AdminRouteGuard>} />
            <Route path="*"            element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      )}
    </AuthProvider>
  );
}

export default App;