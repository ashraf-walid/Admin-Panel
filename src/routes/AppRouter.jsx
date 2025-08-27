import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import App from "../App";
import Dashboard from "../pages/Dashboard";
import AdminPanel from "../pages/AdminPanel";
import ManageUsers from "../pages/ManageUsers";
import ProtectedRoute from "../components/ProtectedRoute";
import useAuthStore from "../store/authStore";

const AppRouter = () => {

  useEffect(() => {
    const unsubscribe = useAuthStore.getState().initializeAuthListener();
    return () => unsubscribe();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route 
          path="/welcome" 
          element={
            <ProtectedRoute>
              <App />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute requireAdmin={true}>
              <AdminPanel />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/users" 
          element={
            <ProtectedRoute requireAdmin={true}>
              <ManageUsers />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter;
