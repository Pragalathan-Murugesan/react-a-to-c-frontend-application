import React, { useState } from "react";
import styles from "../../styles/admin/AdminLogin.module.css";
import { useNavigate, Link } from "react-router-dom";
import logo from "../../assets/a-to-c_logo.png";
import { storage } from "../../utils/storage";
import { AppConstants } from "../../constants/appConstants";
import ApiEndpoints from "../../api/ApiEndpoints";
import { AuthApi } from "../../api/AuthApi";
import { toast } from "react-toastify";

const STATIC_PASSWORD = "jeni@1234"; // set your static password here

const AdminLogin: React.FC = () => {
  const [gatePassword, setGatePassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // Handle static pre-password check
  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (gatePassword.trim() === STATIC_PASSWORD)
    {
      setIsUnlocked(true);
    } else
    {
      alert("Invalid access password!");
    }
  };

  // Handle actual login form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim())
    {
      alert("Email is required!");
      return;
    }

    if (!password.trim())
    {
      alert("Password is required!");
      return;
    }

    try{
      const response = await AuthApi.login(ApiEndpoints.ADMIN_LOGIN, email, password);
              storage.setToken(response?.data.data.token)
              storage.setExpiredTime(response?.data.data.expiredTime)
      navigate("/admin/dashboard");
    } catch (error: any){
      toast.error(error.message || "Signup failed");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.logoWrapper}>
        <Link to="/">
          <img
            src={logo}
            alt="A-to-C Logo"
            className={styles.loginLogoImage}
          />
        </Link>
      </div>

      <div className={styles.card}>
        {!isUnlocked ? (
          <>
            <h2 className={styles.title}>Enter Access Password</h2>
            <form onSubmit={handleGateSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Access Password</label>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={gatePassword}
                  onChange={(e) => setGatePassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className={styles.loginBtn}>
                Unlock
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 className={styles.title}>Admin Login</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Email id</label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Password</label>
                <input
                  type="password"
                  placeholder="•••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className={styles.buttonWrapper}>
                <button type="submit" className={styles.loginBtn}>
                  Login
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
