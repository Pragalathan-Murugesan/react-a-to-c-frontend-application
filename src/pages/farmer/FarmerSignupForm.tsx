import React, { useState, useMemo, memo } from "react";
import { motion } from "framer-motion";
import styles from "../../styles/farmer/FarmerSignupForm.module.css";
import farmerImage from "../../assets/farmerImage.png";
import { useNavigate, Link } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress"; // Material UI loader
// Material Icons
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import LockIcon from "@mui/icons-material/Lock";
import CakeIcon from "@mui/icons-material/Cake";
import AgricultureIcon from "@mui/icons-material/Agriculture";
import logo from "../../assets/a-to-c_logo.png";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const FarmerSignupForm: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    mobileNumber: "",
    password: "",
    age: "",
    farmerType: "",
    pattaOrChittaImageUrl: null,
    addressProofImageUrl: null,
    geoStromFarmingLandImageUrl: null,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);

  const farmerTypeOptions = useMemo(
    () => [
      { label: "Organic", value: "organic" },
      { label: "Inorganic", value: "inorganic" },
    ],
    []
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, type } = e.target;
    const value =
      type === "file"
        ? (e.target as HTMLInputElement).files?.[0] ?? null
        : e.target.value;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  return (
    <div className={styles.container}>
      {/* Left Side: Form */}
      <div className={styles.formSection}>
        <div className={styles.logoWrapper}>
          <Link to="/">
            <img src={logo} alt="A-to-C Logo" className={styles.loginLogoImage} />
          </Link>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <PersonIcon className={styles.icon} />
            <input
              name="firstName"
              type="text"
              placeholder="First Name"
              required
              onChange={handleChange}
            />
          </div>

          <div className={styles.inputGroup}>
            <PersonIcon className={styles.icon} />
            <input
              name="lastName"
              type="text"
              placeholder="Last Name"
              required
              onChange={handleChange}
            />
          </div>

          <div className={styles.inputGroup}>
            <EmailIcon className={styles.icon} />
            <input
              name="emailId"
              type="email"
              placeholder="Email"
              required
              pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$"
              title="Please enter a valid .com email address"
              onChange={handleChange}
            />
          </div>


          <div className={styles.inputGroup}>
            <PhoneAndroidIcon className={styles.icon} />
            <input
              name="mobileNumber"
              type="text"
              placeholder="Mobile Number"
              pattern="\d{10}"
              required
              onChange={handleChange}
            />
          </div>

          <div className={`${styles.inputGroup} ${styles.small}`}>
            <LockIcon className={styles.icon} />
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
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

          <div className={styles.inputGroup}>
            <CakeIcon className={styles.icon} />
            <input
              name="age"
              type="number"
              placeholder="Age"
              required
              onChange={handleChange}
            />
          </div>

          <label className={styles.fileUpload}>
            Patta/Chitta Image
            <input
              type="file"
              name="pattaOrChittaImageUrl"
              accept="image/*"
              required
              onChange={handleChange}
            />
          </label>

          <label className={styles.fileUpload}>
            Address Proof
            <input
              type="file"
              name="addressProofImageUrl"
              accept="image/*"
              required
              onChange={handleChange}
            />
          </label>

          <label className={styles.fileUpload}>
            Geo-Strom Land Image
            <input
              type="file"
              name="geoStromFarmingLandImageUrl"
              accept="image/*"
              required
              onChange={handleChange}
            />
          </label>

          <div className={styles.inputGroup}>
            <AgricultureIcon className={styles.icon} />
            <select
              name="farmerType"
              value={form.farmerType}
              required
              onChange={handleChange}
            >
              <option value="">Farmer Type</option>
              {farmerTypeOptions.map(({ label, value }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            onClick={(e) => {
              e.preventDefault();
              setButtonLoading(true);
            }} whileTap={{ scale: 0.97 }}
            className={styles.submitButton}
          > {buttonLoading ? (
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

      {/* Right Side: Animated Image */}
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
