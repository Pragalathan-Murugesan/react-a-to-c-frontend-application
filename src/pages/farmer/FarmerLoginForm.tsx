import React, { useEffect, useState, memo } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import styles from "../../styles/farmer/FarmerLoginForm.module.css";
import loginBg from "../../assets/farmerImage.png";
import Loader from "../../components/Loader";
import logo from "../../assets/a-to-c_logo.png";
import CircularProgress from "@mui/material/CircularProgress"; // Material UI loader

// Material UI Icons
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const FarmerLoginPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
const [buttonLoading, setButtonLoading] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timeout);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className={styles.loginPage}>
      {/* LEFT: Form */}
      <motion.div
        className={styles.loginRight}
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className={styles.logoWrapper}>
          <Link to="/">
            <img src={logo} alt="A-to-C Logo" className={styles.loginLogoImage} />
          </Link>
        </div>

        <h2 className={styles.title}>Welcome Back, Farmer</h2>

        <form className={styles.form}>
          {/* Email with Icon */}
          <div className={styles.inputGroup}>
            <EmailIcon className={styles.icon} />
            <input type="email" placeholder="Email Address" required />
          </div>

          {/* Password with Show/Hide Toggle */}
          <div className={styles.inputGroup}>
            <LockIcon className={styles.icon} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              style={{ flex: 1 }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "0 5px",
              }}
            >
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </button>
          </div>

          <motion.button
            type="submit"
            className={styles.loginButton}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
           {buttonLoading ? (
      <CircularProgress size={27} sx={{ color: "blue" }} />
    ) : (
      "Sign In"
    )}
      </motion.button>

        </form>

        <p className={styles.signupRedirect}>
          Don’t have an account?{" "}
          <span
            className={styles.signupLink}
            onClick={() => navigate("/farmer/signup")}
          >
            Sign Up
          </span>
        </p>
      </motion.div>

      {/* RIGHT: Background image */}
      <div className={styles.loginLeft}>
        <motion.img
          src={loginBg}
          alt="Farmland"
          className={styles.loginImage}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </div>
    </div>
  );
};
export default React.memo(FarmerLoginPage);
