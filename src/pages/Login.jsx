import React, { useState, useEffect } from "react";
import useAuthStore from "../store/authStore";
import { useNavigate } from "react-router-dom";
import { saveDashboardData } from "../services/firestoreService";

const Login = () => {
  const [email, setEmail] = useState("ashraf@email.com");
  const [password, setPassword] = useState("123456");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("signin"); // 'signin' or 'signup'
  const signIn = useAuthStore((state) => state.signIn);
  const signUp = useAuthStore((state) => state.signUp);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const currentUser = useAuthStore((state) => state.currentUser);
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      // Redirect admins to Admin Panel, and regular users to Dashboard
      const { isAdmin } = useAuthStore.getState();
      navigate(isAdmin ? "/admin" : "/dashboard");
    }
  }, [currentUser, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    
    // Validate input data
    if (mode === "signup" && !name.trim()) {
      setError("Name is required for new accounts");
      setLoading(false);
      return;
    }
    
    try {
      let user;
      if (mode === "signin") {
        user = await signIn(email, password);
        setSuccess("Signed in successfully!");
      } else {
        user = await signUp(email, password);
        // Save new user data
        await saveDashboardData({
          uid: user.uid,
          email: user.email,
          name: name.trim(),
          createdAt: new Date().toISOString(),
        });
        setSuccess("Account created and signed in successfully!");
      }
      // Redirect admins to Admin Panel, and regular users to Dashboard
      const { isAdmin } = useAuthStore.getState();
      setTimeout(() => navigate(isAdmin ? "/admin" : "/dashboard"), 1000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const user = await signInWithGoogle();
      // Save user data if they are new
      if (user.metadata.creationTime === user.metadata.lastSignInTime) {
        await saveDashboardData({
          uid: user.uid,
          email: user.email,
          name: user.displayName || user.email.split('@')[0],
          createdAt: new Date().toISOString(),
        });
      }
      setSuccess("Signed in with Google!");
      // Redirect admins to Admin Panel, and regular users to Dashboard
      const { isAdmin } = useAuthStore.getState();
      setTimeout(() => navigate(isAdmin ? "/admin" : "/dashboard"), 1000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setEmail("");
    setPassword("");
    setName("");
    setError("");
    setSuccess("");
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    clearForm();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
      <div className="w-full max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-sm sm:text-base text-blue-200">Sign in to your account or create a new one</p>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/20">
          {/* Toggle buttons */}
          <div className="flex bg-gray-800/50 rounded-xl p-1 mb-6 sm:mb-8">
            <button
              className={`flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 ${
                mode === 'signin' 
                  ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white shadow-lg' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
              }`}
              onClick={() => handleModeChange('signin')}
              disabled={loading}
              type="button"
            >
              Sign In
            </button>
            <button
              className={`flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 ${
                mode === 'signup' 
                  ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white shadow-lg' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
              }`}
              onClick={() => handleModeChange('signup')}
              disabled={loading}
              type="button"
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit} autoComplete="on">
            {/* Name field for signup only */}
            {mode === "signup" && (
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-200">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required={mode === "signup"}
                  autoComplete="name"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  disabled={loading}
                />
              </div>
            )}

            {/* Email field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-200">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-200">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className={`w-full py-2.5 sm:py-3 px-4 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 text-sm sm:text-base ${
                loading 
                  ? 'bg-gray-700 cursor-not-allowed' 
                  : 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 hover:from-blue-900 hover:to-gray-900 shadow-lg'
              }`}
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white mr-2"></div>
                  <span className="text-xs sm:text-sm">{mode === 'signin' ? "Signing in..." : "Creating account..."}</span>
                </div>
              ) : (
                mode === 'signin' ? "Sign In" : "Create Account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-4 sm:my-6">
            <div className="flex-grow h-px bg-white/20" />
            <span className="mx-3 sm:mx-4 text-gray-300 text-xs sm:text-sm">or continue with</span>
            <div className="flex-grow h-px bg-white/20" />
          </div>

          {/* Google sign-in button */}
          <button
            type="button"
            className={`w-full py-2.5 sm:py-3 px-4 bg-white text-gray-800 rounded-xl font-semibold flex items-center justify-center space-x-2 sm:space-x-3 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm sm:text-base ${
              loading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-gray-50 shadow-lg'
            }`}
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Feedback messages */}
          {success && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-green-500/20 border border-green-500/30 rounded-xl">
              <p className="text-green-300 text-center text-xs sm:text-sm">{success}</p>
            </div>
          )}
          {error && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-red-500/20 border border-red-500/30 rounded-xl">
              <p className="text-red-300 text-center text-xs sm:text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 sm:mt-8">
          <p className="text-gray-300 text-xs sm:text-sm">
            {mode === 'signin' ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              className="text-blue-300 hover:text-blue-200 font-medium transition-colors duration-200"
              onClick={() => handleModeChange(mode === 'signin' ? 'signup' : 'signin')}
              disabled={loading}
            >
              {mode === 'signin' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
