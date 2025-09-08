import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import styles from "../../styles/customer/SignInPage.module.css";
import { CustomerApi } from "../../api/customer/CustomerAPI";
import ApiEndpoints from "../../api/ApiEndpoints";
import { AppConstants } from "../../constants/appConstants";
import logo from "../../assets/a-to-c_logo.png";
import signupImage from "../../assets/shopping.png";
import { toast } from "react-toastify";
import { storage } from "../../utils/storage";
import { motion } from "framer-motion";
import CircularProgress from "@mui/material/CircularProgress";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";

type SignInFormInputs = {
  emailId: string;
  password: string;
  role: string;
};

// Validation schema
const schema = yup.object({
  emailId: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
  role: yup.string().required(),
});

const SignInPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormInputs>({
    resolver: yupResolver(schema),
    defaultValues: { role: "CUSTOMER" },
  });

 const checkExpiration = () => {
    const expiredTime = Number(storage.getExpiredTime()); // seconds
    const role = storage.getRole();
const now = Math.floor(Date.now() / 1000);
    console.log("expiredTime "+expiredTime+" "+now+role)
      if (role !== null || role !== undefined) {
      if (role === AppConstants.FARMER)
      {
        if ( now < expiredTime){
          navigate(AppConstants.FARMER_DASHBOARD_ENDPOINT);
        }
      } else if (role === AppConstants.ADMIN)
      {
        if (now < expiredTime)
        {
          navigate(AppConstants.ADMIN_DASHBOARD_ENDPOINT);
        }
      } else if (role === AppConstants.CUSTOMER){
        if (now < expiredTime ){  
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
  // Handle Sign In
  const handleSignIn = async (data: SignInFormInputs) => {
    try {
      setButtonLoading(true);
      const response = await CustomerApi.customerSignIn(ApiEndpoints.CUSTOMER_LOGIN,data);
        storage.clearAll();
        storage.setToken(response.data.data.token)
        storage.setEmail(response.data.data.emailId)
        storage.setExpiredTime(response.data.data.expiredTime)
        storage.setRole(AppConstants.CUSTOMER);
      toast.success("Customer signIn successful!");
      navigate(AppConstants.CUSTOMER_DASHBOARD_ENDPOINT);
    } catch (error: any) {
      toast.error(error.message || "SignIn failed");
    } finally {
      setButtonLoading(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Left Illustration */}
      <div className={styles.imageSection}>
        <img
          src={signupImage}
          alt="Sign In Illustration"
          className={styles.signupIllustration}
        />
      </div>

      {/* Right Form Section */}
      <div className={styles.formSection}>
        <form onSubmit={handleSubmit(handleSignIn)} className={styles.form}>
          {/* Logo at top */}
          <div className={styles.logoWrapper}>
            <Link to="/">
              <img src={logo} alt="A-to-C Logo" className={styles.loginLogoImage} />
            </Link>
          </div>

          {/* Welcome text */}
          <h2 className={styles.title}>
            Welcome back <EmojiEmotionsIcon fontSize="medium" />
          </h2>
          <p className={styles.subtitle}>Sign in to continue</p>

          {/* Email */}
          <div className={styles.inputGroup}>
            <label>Email</label>
            <input type="email" {...register("emailId")} />
            <p className={styles.error}>{errors.emailId?.message}</p>
          </div>

          {/* Password with toggle */}
          <div className={styles.inputGroup}>
            <label>Password</label>
            <div style={{ position: "relative", width: "100%" }}>
              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                className={styles.input}
                style={{ width: "86%", paddingRight: "40px" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{
                  position: "absolute",
                  right: "8px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </button>
            </div>
            <p className={styles.error}>{errors.password?.message}</p>
          </div>

          {/* Hidden static role */}
          <input type="hidden" value="CUSTOMER" {...register("role")} />

          {/* Submit Button */}
          <motion.button
            type="submit"
            className={styles.submitButton}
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

          {/* Redirect to signup */}
          <p className={styles.signupRedirect}>
            Don’t have an account?{" "}
            <span
              className={styles.signupLink}
              onClick={() => navigate(AppConstants.CUSTOMER_SIGNUP_ENDPOINT)}
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignInPage;
