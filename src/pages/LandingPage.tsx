import React, { useEffect, useState, memo, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import {
  Agriculture as FarmIcon,
  ShoppingCart as CartIcon,
  LocalShipping as DeliveryIcon,
  Email as PaymentIcon,
  ArrowDownward as DownArrow,
} from "@mui/icons-material";
import { Menu, MenuItem, Button } from "@mui/material";
import styles from "../styles/LandingPage.module.css";
import milkImage from "../assets/farm-milk.jpg";
import fruitImage from "../assets/fresh-fruit.jpg";
import vegitables from "../assets/vegetables-garden.jpg";
import logo from "../assets/a-to-c_logo.png";
import ApiEndpoints from "../api/ApiEndpoints";
import { AuthApi } from "../api/AuthApi";
import Loader from "../components/Loader";
import { AppConstants } from "../constants/appConstants";
import { storage } from "../utils/storage";
const ROLES = [
  { title: "Farmer", icon: <FarmIcon fontSize="large" />, action: "Sell Your Products" },
  { title: "Customer", icon: <CartIcon fontSize="large" />, action: "Shop Fresh" },
];

const STEPS = [
  { title: "Sign Up", description: "Create your farmer or customer account", icon: <FarmIcon /> },
  { title: "List or Browse", description: "Farmers list, customers browse fresh produce", icon: <CartIcon /> },
  { title: "Place Orders", description: "Customers place orders, farmers prepare delivery", icon: <DeliveryIcon /> },
  { title: "Secure Payments", description: "Receive payments safely and grow your business", icon: <PaymentIcon /> },
];

const IMAGES = [milkImage, fruitImage, vegitables];

const getProductType = (index: number) =>
  ["Milk", "Poultry", "Fruits", "Vegetables"][index % 4];

const LandingPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [signInAnchorEl, setSignInAnchorEl] = useState<null | HTMLElement>(null);
  const [signUpAnchorEl, setSignUpAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const [stepsInViewRef, areStepsInView] = useInView({ triggerOnce: true, rootMargin: "-100px" });

  const checkFarmerStatus = async () => {
    try
    {
      const farmerEmailId = storage.getFarmerStatus();
      if (farmerEmailId != null || farmerEmailId != undefined)
      {
        const response = await AuthApi.fetchFarmerStatus(ApiEndpoints.FARMER_STATUS, farmerEmailId);
        if (response?.status == 200)
        {
          if (response.data.data == AppConstants.FARMER_PENDING_STATUS)
          {
            navigate("/farmer/verification");
          } else if (response.data.data == AppConstants.FARMER_APPROVED_STATUS)
          {
            navigate("/farmer/login");
          } else
          {
            navigate("/");
          }
        }
      }
    } catch (error: any)
    {
    }

  };
const checkExpiration = () => {
  const expiredTime = Number(storage.getExpiredTime()); // seconds
  const now = Date.now(); // ms
  if (now >= expiredTime * 1000) {
    navigate("/admin/login");
  }
};

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timeout);
  }, []);
  useEffect(() => {
    checkExpiration();
    checkFarmerStatus();
  }, []);


  const openSignInAuthMenu = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => setSignInAnchorEl(e.currentTarget),
    []
  );
  const handleRoleClick = useCallback((role: string) => {
    navigate("/farmer/login");
  }, []);

  const closeSignInAuthMenu = useCallback(() => {
    setSignInAnchorEl(null);
  }, [navigate]);

    const openFarmerSignInAuthMenu = useCallback(() => {
    navigate("/farmer/login");
    setSignInAnchorEl(null);
  }, [navigate]);

    const openCustomerSignInAuthMenu = useCallback(() => {
    navigate("/farmer/login");
    setSignInAnchorEl(null);
  }, [navigate]);

  const openSignUpAuthMenu = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => setSignUpAnchorEl(e.currentTarget),
    []
  );
  const closeSignUpAuthMenu = useCallback(() => {
    setSignUpAnchorEl(null);
  }, [navigate]);
    const openFarmerSignUpAuthMenu = useCallback(() => {
    navigate("/farmer/signup");
    setSignUpAnchorEl(null);
  }, [navigate]);

      const openCustomerSignUpAuthMenu = useCallback(() => {
    navigate("/farmer/signup");
    setSignUpAnchorEl(null);
  }, [navigate]);

  if (loading) return <Loader />;

  return (
    <div className={styles.landingPage}>
      {/* Header */}
      <header className={`${styles.header} ${styles.glassHeader}`}>
        <Link to="/" className={styles.logoWrapper}>
          <img src={logo} alt="FarmConnect Logo" className={styles.logoIcon} />
          {/* <span className={styles.logoText}>FarmConnect </span> */}
          <span className={styles.logoText}>Jeni👩 FarmConnect </span>
        </Link>
        <div className={styles.headerButtons}>
          <Button onClick={openSignInAuthMenu} variant="contained" className={styles.signInButton} endIcon={<DownArrow />}>
            Sign In
          </Button>
          <Menu anchorEl={signInAnchorEl} open={Boolean(signInAnchorEl)} onClose={closeSignInAuthMenu}>
            <MenuItem onClick={openFarmerSignInAuthMenu}>Farmer</MenuItem>
            <MenuItem onClick={openCustomerSignInAuthMenu}>Customer</MenuItem>
          </Menu>

          <Button onClick={openSignUpAuthMenu} variant="outlined" className={styles.signUpButton} endIcon={<DownArrow />}>
            Sign Up
          </Button>
          <Menu anchorEl={signUpAnchorEl} open={Boolean(signUpAnchorEl)} onClose={closeSignUpAuthMenu}>
            <MenuItem onClick={openFarmerSignUpAuthMenu}>Farmer</MenuItem>
            <MenuItem onClick={openCustomerSignUpAuthMenu}>Customer</MenuItem>
          </Menu>
        </div>
      </header>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            Fresh from <span className={styles.highlight}>Farm</span> to Your <span className={styles.highlight}>Doorstep</span>
          </motion.h1>
          <p className={styles.heroSubtitle}>
            Bringing farmers and consumers together for fresher, greener produce 🌱</p>
          {/* <div className={styles.roleCards}>
            {ROLES.map((role, index) => (
              <motion.div key={index} className={styles.roleCard} whileHover={{ y: -6 }}>
                {role.icon}
                <h3>{role.title}</h3>
                <button className={styles.cardButton}>{role.action}</button>
              </motion.div>
            ))}
          </div> */}
          <div className={styles.roleCards}>
            {ROLES.map((role, index) => (
              <motion.div
                key={index}
                className={styles.roleCard}
                whileHover={{ y: -6 }}
                onClick={() => handleRoleClick(role.title)}
              >
                {role.icon}
                <h3>{role.title}</h3>
                <button
                  className={styles.cardButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRoleClick(role.title);
                  }}
                >
                  {role.action}
                </button>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Product Showcase */}
      <section className={styles.productShowcase}>
        <p className={styles.farmHeader}>
          Direct from farmers. Quality you can trust.
        </p>

        <div className={styles.marquee}>
          <div className={styles.marqueeContent}>
            {IMAGES.concat(IMAGES).map((src, idx) => (
              <motion.div key={idx} className={styles.productCard} whileHover={{ scale: 1.03 }}>
                <img src={src} alt={getProductType(idx)} loading="lazy" />
                <div className={styles.productInfo}>
                  <h4>Fresh {getProductType(idx)}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.flowSection} ref={stepsInViewRef}>
        <h2>How It Works</h2>
        <div className={styles.flowSteps}>
          {STEPS.map((step, index) => (
            <motion.div
              key={index}
              className={styles.step}
              animate={{ opacity: areStepsInView ? 1 : 0, y: areStepsInView ? 0 : 20 }}
              transition={{ delay: index * 0.2 }}
            >
              <div className={styles.stepIcon}>{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© 2025 FarmConnect — Bringing Freshness Home</p>
      </footer>
    </div>
  );
};

export default memo(LandingPage);
