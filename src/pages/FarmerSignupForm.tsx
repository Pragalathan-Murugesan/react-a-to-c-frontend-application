import React, { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import styles from "../styles/FarmerSignupForm.module.css";
import signupImage from "../assets/a-to-c_logo.png";
import { Link, useNavigate } from "react-router-dom";
const FarmerSignupForm: React.FC = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    mobileNumber: "",
    password: "",
    age: "",
    role: "",
    farmerType: "",
    pattaOrChittaImageUrl: null,
    addressProofImageUrl: null,
    geoStromFarmingLandImageUrl: null,
  });

  const navigate = useNavigate();
  const farmerTypeOptions = useMemo(
    () => [
      { label: "Organic", value: "organic" },
      { label: "Inorganic", value: "inorganic" },
    ],
    []
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, type } = e.target as HTMLInputElement;
    const value = type === "file" ? (e.target as HTMLInputElement).files?.[0] ?? null : e.target.value;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", form);
    // Navigate or submit data here
  };

  return (
    <div className={styles.signupWrapper}>
      {/* Left Side */}
      <div className={styles.signupLeft}>
        <motion.form
          className={styles.signupForm}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link to="/">
            <img src={signupImage} alt="Logo" className={styles.signupImage} />
          </Link>

          <h2 className={styles.formTitle}>Farmer Sign Up</h2>

          <div className={styles.formGrid}>
            <input name="firstName" type="text" placeholder="First Name" required onChange={handleChange} />
            <input name="lastName" type="text" placeholder="Last Name" required onChange={handleChange} />
            <input name="emailId" type="email" placeholder="Email" required onChange={handleChange} />
            <input name="mobileNumber" type="text" placeholder="Mobile Number" pattern="\d{10}" required onChange={handleChange} />
            <input name="password" type="password" placeholder="Password" required onChange={handleChange} />
            <input name="age" type="number" placeholder="Age" required onChange={handleChange} />

            <label className={styles.fileUpload}>
              Patta/Chitta Image
              <input type="file" name="pattaOrChittaImageUrl" accept="image/*" required onChange={handleChange} />
            </label>
            <label className={styles.fileUpload}>
              Address Proof
              <input type="file" name="addressProofImageUrl" accept="image/*" required onChange={handleChange} />
            </label>
            <label className={styles.fileUpload}>
              Geo-Strom Land Image
              <input type="file" name="geoStromFarmingLandImageUrl" accept="image/*" required onChange={handleChange} />
            </label>

            <select name="farmerType" value={form.farmerType} required onChange={handleChange}>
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
            className={styles.submitButton}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Sign Up
          </motion.button>
        </motion.form>
      </div>

      {/* Right Side */}
      <div className={styles.signupRight}></div>
    </div>
  );
};

export default React.memo(FarmerSignupForm);
