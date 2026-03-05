import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { Toaster } from "react-hot-toast";
import { Loader2 } from "lucide-react";

import Home from "./pages/Home";
import { auth } from "./services/firebase";
import { setUser, setLoading } from "./reduxSlices/auth/authSlice";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Builder from "./pages/Builder";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import Pricing from "./pages/Pricing";

const App = () => {
  const dispatch = useDispatch();
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    dispatch(setLoading(true));

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(
          setUser({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName || "User",
          }),
        );
      } else {
        dispatch(setUser(null));
      }

      setIsInitializing(false);
      dispatch(setLoading(false));
    });

    return () => unsubscribe();
  }, [dispatch]);

  if (isInitializing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-500 font-medium">
        <Loader2 className="w-10 h-10 animate-spin text-rose-600 mb-4" />
        Initializing ShaadiBio...
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      <Router>
        <Routes>
          {/* Public Routes - Accessible by everyone */}
          <Route path="/" element={<Home />} />
          {/* MOVED: Builder is now public so Guest Users can create biodata */}
          <Route path="/builder" element={<Builder />} />

          {/* Auth Routes: Only accessible when NOT logged in */}
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Protected Routes: Only accessible when logged in */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Fallback redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;