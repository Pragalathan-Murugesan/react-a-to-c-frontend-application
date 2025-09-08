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
  { title: AppConstants.FARMER, icon: <FarmIcon fontSize="large" />, action: "Sell Your Products" },
  { title: AppConstants.CUSTOMER, icon: <CartIcon fontSize="large" />, action: "Shop Fresh" },
  { title: AppConstants.ADMIN, icon: <CartIcon fontSize="large" />, action: "Admin" },
];

const STEPS = [
  { title: "Sign Up", description: "Create your farmer or customer account", icon: <FarmIcon /> },
  { title: "List or Browse", description: "Farmers list, customers browse fresh produce", icon: <CartIcon /> },
  { title: "Place Orders", description: "Customers place orders, farmers prepare delivery", icon: <DeliveryIcon /> },
  { title: "Secure Payments", description: "Receive payments safely and grow your business", icon: <PaymentIcon /> },
];

const IMAGES = [milkImage, fruitImage, vegitables];

const getProductType = (index: number) =>
  ["Milk", "Fruits", "Vegetables"][index % 3];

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
        const response = await AuthApi.fetchFarmerStatus(ApiEndpoints.FARMER_STATUS, farmerEmailId,ApiEndpoints.FARMER);
        if (response?.status == 200)
        {
          if (response.data.data == AppConstants.FARMER_PENDING_STATUS)
          {
            navigate(AppConstants.FARMER_VERIFICATION_ENDPOINT);
          } else if (response.data.data == AppConstants.FARMER_APPROVED_STATUS){
                const expiredTime = Number(storage.getExpiredTime()); // seconds
                const now = Math.floor(Date.now() / 1000);
                  if ( now < expiredTime){
          navigate(AppConstants.FARMER_DASHBOARD_ENDPOINT);
        }else{
        navigate(AppConstants.LANDING);
        }
          } else
          {
            navigate(AppConstants.LANDING);
          }
        }
      }
    } catch (error: any)
    {
    }

  };
  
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
    if (role === AppConstants.ADMIN){
      navigate(AppConstants.ADMIN_LOGIN_ENDPOINT);
    } else if (role === AppConstants.FARMER){
      navigate(AppConstants.FARMER_LOGIN_ENDPOINT);
    } else if (role === AppConstants.CUSTOMER){
      navigate(AppConstants.CUSTOMER_LOGIN_ENDPOINT);
    }

  }, []);

  const closeSignInAuthMenu = useCallback(() => {
    setSignInAnchorEl(null);
  }, [navigate]);

  const openFarmerSignInAuthMenu = useCallback(() => {
    navigate(AppConstants.FARMER_LOGIN_ENDPOINT);
    setSignInAnchorEl(null);
  }, [navigate]);

  const openCustomerSignInAuthMenu = useCallback(() => {
    navigate(AppConstants.CUSTOMER_LOGIN_ENDPOINT);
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
    navigate(AppConstants.FARMER_SIGNUP_ENDPOINT);
    setSignUpAnchorEl(null);
  }, [navigate]);

  const openCustomerSignUpAuthMenu = useCallback(() => {
    navigate(AppConstants.CUSTOMER_SIGNUP_ENDPOINT);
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
          <div className={styles.content}>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            Fresh from <span className={styles.highlight}>Farm</span> to Your <span className={styles.highlight}>Doorstep</span>
          </motion.h1>
          <p className={styles.heroSubtitle}>
            Bringing farmers and consumers together for fresher, greener produce 🌱</p>
            </div>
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
