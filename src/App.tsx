import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import FarmerSignupForm from "./pages/farmer/FarmerSignupForm";
import FarmerLoginForm from "./pages/farmer/FarmerLoginForm";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FarmerDashboard from "./pages/farmer/FarmerDashboard ";
import VerificationStatus from "./pages/farmer/VerificationStatus";
import AdminLogin from "./pages/admin/AdminLogin";
import Layout from "./pages/admin/Layout";
import SignupPage from "./pages/customer/SignupPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { storage } from "./utils/storage";
import SignInPage from "./pages/customer/SignIn";

import DashboardPage from "./pages/customer/DashboardPage";
function App() {

  // const navigate = useNavigate();
  // const checkExpiration = () => {
  //   const expiredTime = Number(storage.getExpiredTime()); // timestamp in seconds
  //   const now = Date.now();

  //   if (!expiredTime){
  //     // no session stored
  //     navigate("/");
  //     return;
  //   }

  //   if (now >= expiredTime * 1000){
  //     // expired
  //     navigate("/");
  //   } else {
  //     //  → go to dashboard
  //     navigate("/admin/dashboard");
  //   }
  // };
  // useEffect(() => {
  //   checkExpiration();
  // });
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/farmer/signup" element={<FarmerSignupForm />} />
        <Route path="/farmer/login" element={<FarmerLoginForm />} />
        <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
        <Route path="/farmer/verification" element={<VerificationStatus />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/customer/signup" element={<SignupPage />} />
        <Route path="/customer/signin" element={<SignInPage />} />
        <Route path="/customer/dashboard" element={<DashboardPage />} />


        {/* Add more routes as needed */}
      </Routes>

      {/* ToastContainer must be outside Routes */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </Router>
  );
}

export default App;
