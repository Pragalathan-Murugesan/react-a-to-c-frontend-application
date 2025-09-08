import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import styles from "../../styles/customer/SignupPage.module.css";
import { CustomerApi } from "../../api/customer/CustomerAPI";
import ApiEndpoints from "../../api/ApiEndpoints";
import { AppConstants } from "../../constants/appConstants";
import logo from "../..//assets/a-to-c_logo.png"; 
import signupImage from "../../assets/shopping.png"; 
import { toast } from "react-toastify";
import { storage } from "../../utils/storage";
import { motion } from "framer-motion";
import CircularProgress from "@mui/material/CircularProgress";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

type SignupFormInputs = {
  firstName: string;
  lastName: string;
  emailId: string;
  mobileNumber: string;
  password: string;
  age: number;
  address: string;
  role: string;
  lat: number;
  lng: number;
};

// Validation schema
const schema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  emailId: yup.string().email("Invalid email").required("Email is required"),
  mobileNumber: yup
    .string()
    .matches(/^[0-9]{10}$/, "Enter valid 10-digit mobile number")
    .required("Mobile number is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  age: yup
    .number()
    .typeError("Age must be a number")
    .min(18, "You must be at least 18")
    .max(100, "Enter valid age")
    .required("Age is required"),
  address: yup.string().required("Address is required"),
  role: yup.string().required("Role is required"),
  lat: yup.number().required(),
  lng: yup.number().required(),
});

const SignupPage: React.FC = () => {
  const [locationError, setLocationError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [buttonLoading, setButtonLoading] = useState(false);
const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SignupFormInputs>({
    resolver: yupResolver(schema),
  });

  // Get user location automatically
  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setValue("lat", position.coords.latitude);
          setValue("lng", position.coords.longitude);
          setLocationError(null);
        },
        () => {
          setLocationError("Location access denied. Please enable GPS.");
        }
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
    }
  };

  const handleSignUp = async (data: SignupFormInputs) => {
    try{
        setButtonLoading(true);    
        console.log("data "+data.address+" "+data.age+" "+data.emailId+" "+data.lat+" "+data.lng+" "+data.role)
        const response = await CustomerApi.customerSignUp(ApiEndpoints.CUSTOMER_SIGNUP, data);
        setButtonLoading(false);    
        storage.clearAll();
        setButtonLoading(false);
        toast.success("Customer signUp successful!");
        navigate(AppConstants.CUSTOMER_LOGIN_ENDPOINT);
      
    } catch (error: any){
      setButtonLoading(false);
      toast.error(error.message || "Signup failed");
    }
  };
  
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
    getLocation();
  }, []);

  const onSubmit = (data: SignupFormInputs) => {
    console.log("Signup Data:", data);
    alert("Signup successful!");
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Left Illustration Section */}
      <div className={styles.imageSection}>
        <img
          src={signupImage}
          alt="Signup Illustration"
          className={styles.signupIllustration}
        />
      </div>

      {/* Right Form Section */}
      <div>

      <form onSubmit={handleSubmit(handleSignUp)} className={styles.form}>
        <div className={styles.logoWrapper}>
          <Link to="/">
            <img src={logo} alt="A-to-C Logo" className={styles.loginLogoImage} />
          </Link>
        </div>
  <h2 className={styles.title}>Create Your Account</h2>

  <div className={styles.inputGroup}>
    <label>First Name</label>
    <input {...register("firstName")} />
    <p className={styles.error}>{errors.firstName?.message}</p>
  </div>

  <div className={styles.inputGroup}>
    <label>Last Name</label>
    <input {...register("lastName")} />
    <p className={styles.error}>{errors.lastName?.message}</p>
  </div>

  <div className={styles.inputGroup}>
    <label>Email</label>
    <input type="email" {...register("emailId")} />
    <p className={styles.error}>{errors.emailId?.message}</p>
  </div>

  <div className={styles.inputGroup}>
    <label>Mobile Number</label>
    <input {...register("mobileNumber")} />
    <p className={styles.error}>{errors.mobileNumber?.message}</p>
  </div>

<div className={styles.inputGroup}>
  <label>Password</label>
  <div style={{ position: "relative", width: "100%" }}>
    <input
      type={showPassword ? "text" : "password"}
      {...register("password")}
      className={styles.input} 
      style={{ width: "81%", paddingRight: "40px" }} 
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
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
    </button>
  </div>
  <p className={styles.error}>{errors.password?.message}</p>
</div>
  <div className={styles.inputGroup}>
    <label>Age</label>
    <input type="number" {...register("age")} />
    <p className={styles.error}>{errors.age?.message}</p>
  </div>

  <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
    <label>Address</label>
    <input {...register("address")} />
    <p className={styles.error}>{errors.address?.message}</p>
  </div>

<input type="hidden" value="CUSTOMER" {...register("role")} />
  <input type="hidden" {...register("lat")} />
  <input type="hidden" {...register("lng")} />

  {locationError && (
    <p className={styles.error}>{locationError}</p>
  )}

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
    "Sign Up"
  )}
</motion.button>
 <p className={styles.signupRedirect}>
          Already have an account?{" "}
          <span
            className={styles.signupLink}
            onClick={() => navigate(AppConstants.CUSTOMER_LOGIN_ENDPOINT)}
          >
            Sign In
          </span>
        </p>
</form>
  
      </div>
    </div>
  );
};

export default SignupPage;
