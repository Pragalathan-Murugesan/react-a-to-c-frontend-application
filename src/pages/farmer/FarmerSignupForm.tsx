import React, { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import styles from "../../styles/farmer/FarmerSignupForm.module.css";
import farmerImage from "../../assets/farmerImage.png";
import { useNavigate, Link } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import ApiEndpoints from "../../api/ApiEndpoints";
import { AuthApi } from "../../api/AuthApi";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import LockIcon from "@mui/icons-material/Lock";
import CakeIcon from "@mui/icons-material/Cake";
import AgricultureIcon from "@mui/icons-material/Agriculture";
import logo from "../../assets/a-to-c_logo.png";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { toast } from "react-toastify";
import VerificationStatus from "./VerificationStatus";
import { storage } from "../../utils/storage";
import { AppConstants } from "../../constants/appConstants";


type LocationType = {
  lat: number | null;
  lng: number | null;
};
const FarmerSignupForm: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    role: ApiEndpoints.FARMER,
    mobileNumber: "",
    password: "",
    age: "",
    farmerType: "",
    pattaOrChittaImageUrl: null,
    addressProofImageUrl: null,
    geoStromFarmingLandImageUrl: null,
  });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [showPassword, setShowPassword] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [location, setLocation] = useState<LocationType>({ lat: null, lng: null });

  const farmerTypeOptions = useMemo(
    () => [
      { label: "Organic", value: "organic" },
      { label: "Inorganic", value: "inorganic" },
    ],
    []
  );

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
    checkExpiration();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, type, value, files } = e.target as HTMLInputElement;

    if (type === "file" && files && files[0])
    {
      setForm(prev => ({
        ...prev,
        [name]: files[0]
      }));
    } else
    {
      setForm(prev => ({
        ...prev,
        [name]: value
      }));
    }

    setFormErrors(prev => ({
      ...prev,
      [name]: value ? "" : prev[name]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors: { [key: string]: string } = {};
    if (!form.firstName.trim()) errors.firstName = "First name is required";
    if (!form.lastName.trim()) errors.lastName = "Last name is required";
    if (!form.emailId.trim()) errors.emailId = "Email is required";
    if (!/^\d{10}$/.test(form.mobileNumber.trim()))
    {
      errors.mobileNumber = "Mobile number must be exactly 10 digits";
    }
    if (!form.mobileNumber.trim()) errors.mobileNumber = "Mobile number is required";
    if (!form.password.trim()) errors.password = "Password is required";
    if (!form.age) errors.age = "Age is required";
    if (!form.age || isNaN(Number(form.age)) || Number(form.age) <= 0)
    {
      errors.age = "Age must be a number greater than 0";
    }
    if (!form.farmerType) errors.farmerType = "Farmer type is required";
    if (!form.pattaOrChittaImageUrl) errors.pattaOrChittaImageUrl = "Patta/Chitta image is required";
    if (!form.addressProofImageUrl) errors.addressProofImageUrl = "Address proof is required";
    if (!form.geoStromFarmingLandImageUrl) errors.geoStromFarmingLandImageUrl = "Geo-Strom image is required";

    setFormErrors(errors);

    if (Object.keys(errors).length > 0)
    {
      const firstErrorField = Object.keys(errors)[0];
      const el = document.querySelector(`[name="${firstErrorField}"]`) as HTMLElement;
      if (el)
      {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus();
      }
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null && value !== undefined)
      {
        formData.append(key, value as Blob | string);
      }
    });

    setButtonLoading(true);
    try
    {
      // const farmerStatus = await AuthApi.fetchFarmerStatus(ApiEndpoints.FARMER_STATUS, form.emailId);
      // if (farmerStatus?.status === 200){
      //   const status = farmerStatus.data.ata;
      //   if (status === AppConstants.FARMER_PENDING_STATUS)
      //   {
      //   navigate(AppConstants.FARMER_VERIFICATION_ENDPOINT);
      //   }
      // } else{
        const response = await AuthApi.signUp(ApiEndpoints.SIGNUP, formData);
        storage.clearAll();
        storage.setFarmerStatus(form.emailId)
        storage.setRole(AppConstants.FARMER);
        setButtonLoading(false);
        toast.success("Farmer signUp successful!");
        navigate(AppConstants.FARMER_VERIFICATION_ENDPOINT);
      // }
    } catch (error: any)
    {
      setButtonLoading(false);
      toast.error(error.message || "Signup failed");
    }
  };


  const renderError = (field: string) =>
    formErrors[field] && <span className={styles.error}>{formErrors[field]}</span>;

  return (
    <div className={styles.container}>
      <div className={styles.formSection}>
        <div className={styles.logoWrapper}>
          <Link to="/">
            <img src={logo} alt="A-to-C Logo" className={styles.loginLogoImage} />
          </Link>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          {/* First Name */}
          <label className={styles.fieldLabel}>
            First Name <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <PersonIcon className={styles.icon} />
            <input
              placeholder="Enter your first name"
              name="firstName"
              type="text"
              value={form.firstName}
              onChange={handleChange}
            />
          </div>
          {renderError("firstName")}

          {/* Last Name */}
          <label className={styles.fieldLabel}>
            Last Name <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <PersonIcon className={styles.icon} />
            <input
              name="lastName"
              placeholder="Enter your last name"
              type="text"
              value={form.lastName}
              onChange={handleChange}
            />
          </div>
          {renderError("lastName")}

          {/* Email */}
          <label className={styles.fieldLabel}>
            Email <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <EmailIcon className={styles.icon} />
            <input
              name="emailId"
              type="email"
              placeholder="Enter your email"
              value={form.emailId}
              onChange={handleChange}
            />
          </div>
          {renderError("emailId")}

          {/* Mobile */}
          <label className={styles.fieldLabel}>
            Mobile Number <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <PhoneAndroidIcon className={styles.icon} />
            <input
              name="mobileNumber"
              placeholder="Enter your mobile number"
              type="text"
              maxLength={10}
              pattern="\d*"
              onKeyDown={(e) => {
                const allowedKeys = [
                  "Backspace", "Delete", "Tab", "Escape", "Enter",
                  "ArrowLeft", "ArrowRight", "Home", "End"
                ];

                if (allowedKeys.includes(e.key)) return;

                if (!/^\d$/.test(e.key))
                {
                  e.preventDefault();
                }
              }}
              inputMode="numeric"
              value={form.mobileNumber}
              onChange={handleChange}
            />
          </div>
          {renderError("mobileNumber")}

          {/* Password */}
          <label className={styles.fieldLabel}>
            Password <span className={styles.required}>*</span>
          </label>
          <div className={`${styles.inputGroup} ${styles.small}`}>
            <LockIcon className={styles.icon} />
            <input
              name="password"
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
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

          {/* Age */}
          <label className={styles.fieldLabel}>
            Age <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <CakeIcon className={styles.icon} />
            <input
              name="age"
              placeholder="Enter your age"
              type="number"
              value={form.age}
              onChange={handleChange}
            />
          </div>
          {renderError("age")}

          {/* File Uploads */}
          <label className={styles.fieldLabel}>
            Patta/Chitta Image <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <input
              type="file"
              name="pattaOrChittaImageUrl"
              accept="image/*"
              onChange={handleChange}
            />
          </div>
          {renderError("pattaOrChittaImageUrl")}

          <label className={styles.fieldLabel}>
            Address Proof <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <input
              type="file"
              name="addressProofImageUrl"
              accept="image/*"
              onChange={handleChange}
            />
          </div>
          {renderError("addressProofImageUrl")}

          <label className={styles.fieldLabel}>
            Geo-Strom Land Image <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <input
              type="file"
              name="geoStromFarmingLandImageUrl"
              accept="image/*"
              onChange={handleChange}
            />
          </div>
          {renderError("geoStromFarmingLandImageUrl")}

          {/* Farmer Type */}
          <label className={styles.fieldLabel}>
            Farmer Type <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <AgricultureIcon className={styles.icon} />
            <select
              name="farmerType"
              value={form.farmerType}
              onChange={handleChange}
            >
              <option value="">Select Farmer Type</option>
              {farmerTypeOptions.map(({ label, value }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          {renderError("farmerType")}

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className={styles.submitButton}
          >
            {buttonLoading ? (
              <CircularProgress size={27} sx={{ color: "blue" }} />
            ) : (
              "Sign Up"
            )}
          </motion.button>
        </form>

        <p className={styles.signupRedirect}>
          Already have an account?{" "}
          <span
            className={styles.signupLink}
            onClick={() => navigate("/farmer/login")}
          >
            Login
          </span>
        </p>

      </div>

      {/* Right Side Image */}
      <motion.div
        className={styles.imageSection}
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
      >
        <img src={farmerImage} alt="Farmer" />
      </motion.div>
    </div>
  );
};

export default React.memo(FarmerSignupForm);
