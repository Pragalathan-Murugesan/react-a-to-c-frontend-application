import React, { useEffect, useState, useCallback, useRef, memo } from "react";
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


  const checkExpiration = () => {
    const expiredTime = Number(storage.getExpiredTime()); 
    const role = storage.getRole();
      const now = Date.now(); // ms
      if (role !== null || role !== undefined) {
      if (role === AppConstants.FARMER)
      {
        if ( now < expiredTime * 1000){
          navigate(AppConstants.FARMER_DASHBOARD_ENDPOINT);
        }
      } else if (role === AppConstants.ADMIN)
      {
        if (now < expiredTime * 1000)
        {
          navigate(AppConstants.ADMIN_DASHBOARD_ENDPOINT);
        }
        } else if (role === AppConstants.CUSTOMER){
            if (now < expiredTime * 1000){
            navigate(AppConstants.CUSTOMER_LOGIN_ENDPOINT);
            }else{
            navigate(AppConstants.CUSTOMER_DASHBOARD_ENDPOINT);
          }
          
         }
       }else{
         storage.clearAll()
          navigate(AppConstants.FARMER_SIGNUP_ENDPOINT);
        }
  };

  useEffect(() => {
    checkExpiration();
  }, []);
  // Handle static pre-password check
  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (gatePassword.trim() === STATIC_PASSWORD)
    {
      setIsUnlocked(true);
    } else
    {
      toast.error("Invalid access password!");
    }
  };

  // Handle actual login form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim())
    {
      toast.error("Email is required!");
      return;
    }

    if (!password.trim())
    {
      toast.error("Password is required!");
      return;
    }

    try
    {
      const response = await AuthApi.login(ApiEndpoints.ADMIN_LOGIN, email, password,ApiEndpoints.ADMIN);
      storage.clearAll();
      storage.setToken(response?.data.data.token)
      storage.setExpiredTime(response?.data.data.expiredTime)
      storage.setRole(AppConstants.ADMIN);
      toast.success("Admin login Successfully");
      navigate(AppConstants.ADMIN_DASHBOARD_ENDPOINT);
    } catch (error: any)
    {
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
