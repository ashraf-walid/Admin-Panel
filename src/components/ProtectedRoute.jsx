import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { currentUser, isAuthChecked, isAdmin } = useAuthStore();

  // انتظار التحقق من حالة المصادقة
  if (!isAuthChecked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  // التحقق من تسجيل الدخول
  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  // التحقق من صلاحيات المشرف إذا كانت مطلوبة
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/welcome" replace />;
  }

  return children;
};

export default ProtectedRoute; 