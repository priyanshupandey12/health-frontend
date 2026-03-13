// src/App.jsx
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import useAuthStore from "./store/authStore";
import ProtectedRoute from "./components/ProctectedRoute";

import Home from "./pages/HomePage";
import Login    from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/Dashboard";
 import History  from "./pages/History";
 import Report   from "./pages/Report";
 import Profile  from "./pages/Profile";

export default function App() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hasCheckedAuth  = useAuthStore((s) => s.hasCheckedAuth);  // ✅
  const getMe           = useAuthStore((s) => s.getMe);

  useEffect(() => { getMe(); }, []);

  if (!hasCheckedAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-[#4ade80] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>

  
      <Route path="/"         element={<Home />} />
        <Route path="/login"    element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />} />

       
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          }
        />
      
        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <Report />
            </ProtectedRoute>
          }
        />
      
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        /> 


        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}