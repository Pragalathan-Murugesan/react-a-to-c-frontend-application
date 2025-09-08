import React, { useEffect, useState, useCallback, useRef, memo } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import styles from "../../styles/farmer/FarmerLoginForm.module.css";
import loginBg from "../../assets/farmerImage.png";
import Loader from "../../components/Loader";
import logo from "../../assets/a-to-c_logo.png";
import CircularProgress from "@mui/material/CircularProgress";
import ApiEndpoints from "../../api/ApiEndpoints";
import { AuthApi } from "../../api/AuthApi";
import { toast } from "react-toastify";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { storage } from "../../utils/storage";
import { AppConstants } from "../../constants/appConstants";
const FarmerLoginPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [form, setForm] = useState({ emailId: "", password: "" });

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const checkExpiration = () => {
    const expiredTime = Number(storage.getExpiredTime()); // seconds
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
    const timeout = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timeout);

  }, []);

  useEffect(() => {
    checkExpiration();
  }, []);
  if (loading) return <Loader />;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



  const validateForm = () => {
    let errors: { [key: string]: string } = {};

    if (!form.emailId.trim())
    {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.emailId))
    {
      errors.email = "Invalid email address";
    }

    if (!form.password.trim())
    {
      errors.password = "Password is required";
    }

    setFormErrors(errors);
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();

    if (Object.keys(errors).length > 0)
    {
      // Focus first invalid input
      if (errors.email)
      {
        emailRef.current?.focus();
      } else if (errors.password)
      {
        passwordRef.current?.focus();
      }
      return;
    }
    setButtonLoading(true);
    try
    {
      const response = await AuthApi.login(ApiEndpoints.LOGIN, form.emailId, form.password,ApiEndpoints.FARMER);
      if (response?.status == 200)
      {
        storage.clearAll();
        storage.setToken(response.data.data.token)
        storage.setEmail(response.data.data.emailId)
        storage.setExpiredTime(response.data.data.expiredTime)
        storage.setFarmerStatus(form.emailId)
        storage.setRole(AppConstants.FARMER);
        setButtonLoading(false);
        toast.success("Farmer login successful!");
        if (response.data.data.status == AppConstants.FARMER_PENDING_STATUS)
        {
          navigate("/farmer/verification");
        } else if (response.data.data.status == AppConstants.FARMER_APPROVED_STATUS)
        {
          navigate("/farmer/dashboard");
        } else if (response.data.data.status == AppConstants.FARMER_REJECTED_STATUS)
        {
          navigate("/");
        }
      } else
      {
        setButtonLoading(false);
      }
    } catch (error: any)
    {
      setButtonLoading(false);
      toast.error(error.message || "Signup failed");
    }
  };

  const renderError = (field: string) =>
    formErrors[field] && (
      <span className={styles.error}>{formErrors[field]}</span>
    );

  return (
    <div className={styles.loginPage}>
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

        <form className={styles.form} onSubmit={handleSubmit}>
          {/* Email Field */}
          <label className={styles.fieldLabel}>
            Email Address <span style={{ color: "red" }}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <EmailIcon className={styles.icon} />
            <input
              ref={emailRef}
              type="emailId"
              name="emailId"
              placeholder="Enter your emailId"
              value={form.emailId}
              onChange={handleChange}
            />
          </div>
          {renderError("emailId")}

          {/* Password Field */}
          <label className={styles.fieldLabel}>
            Password <span style={{ color: "red" }}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <LockIcon className={styles.icon} />
            <input
              ref={passwordRef}
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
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
          {renderError("password")}

          {/* Submit Button */}
          <motion.button
            type="submit"
            className={styles.loginButton}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={buttonLoading}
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
            onClick={() => navigate(AppConstants.FARMER_SIGNUP_ENDPOINT)}
          >
            Sign Up
          </span>
        </p>
      </motion.div>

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

export default memo(FarmerLoginPage);
