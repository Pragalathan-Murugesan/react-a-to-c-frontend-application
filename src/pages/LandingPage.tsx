import React, { useEffect, useState, memo, useMemo } from "react";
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
import groceryImage from "../assets/poultry-farm.jpg";
import fruitImage from "../assets/fresh-fruit.jpg";
import vegitables from "../assets/vegetables-garden.jpg";
import logo from "../assets/a-to-c_logo.png";

/* Loader component using logo */
const Loader: React.FC = () => (
  <div className={styles.loaderWrapper}>
    <img src={logo} alt="Loading FarmConnect" className={styles.logoLoader} />
  </div>
);

const LandingPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [signInAnchorEl, setSignInAnchorEl] = useState<null | HTMLElement>(null);
  const [signUpAnchorEl, setSignUpAnchorEl] = useState<null | HTMLElement>(null);

  const navigate = useNavigate();
  const [stepsInViewRef, areStepsInView] = useInView({ triggerOnce: true, rootMargin: "-100px" });

  // Loader timeout
  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timeout);
  }, []);

  // Static data memoized
  const roles = useMemo(
    () => [
      { title: "Farmer", icon: <FarmIcon fontSize="large" />, action: "Get Started" },
      { title: "Customer", icon: <CartIcon fontSize="large" />, action: "Start Shopping" },
    ],
    []
  );

  const steps = useMemo(
    () => [
      {
        title: "Join FarmConnect",
        description: "Create your profile as a farmer and buyer",
        icon: <FarmIcon className={styles.stepIcon} />,
      },
      {
        title: "List or Browse Produce",
        description: "Farmers list products, buyers browse fresh local options.",
        icon: <CartIcon className={styles.stepIcon} />,
      },
      {
        title: "Place & Fulfill Orders",
        description: "Buyers place orders, farmers prepare for delivery.",
        icon: <DeliveryIcon className={styles.stepIcon} />,
      },
      {
        title: "Get Paid & Grow",
        description: "Complete the delivery and get paid securely.",
        icon: <PaymentIcon className={styles.stepIcon} />,
      },
    ],
    []
  );

  const images = useMemo(() => [milkImage, groceryImage, fruitImage, vegitables], []);

  // Menu handlers
  const openSignInAuthMenu = (e: React.MouseEvent<HTMLButtonElement>) => setSignInAnchorEl(e.currentTarget);
  const closeSignInAuthMenu = () => {
    navigate("/signup/farmer");
    setSignInAnchorEl(null);
  };

  const openSignUpAuthMenu = (e: React.MouseEvent<HTMLButtonElement>) => setSignUpAnchorEl(e.currentTarget);
  const closeSignUpAuthMenu = () => setSignUpAnchorEl(null);

  if (loading) return <Loader />;

  return (
    <div className={styles.landingPage}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <Link to="/" className={styles.logoWrapper}>
            <img src={logo} alt="FarmConnect Logo" className={styles.logoIcon} />
          </Link>
          <span className={styles.logoAccent}>Farm</span>Connect
        </div>
        <div className={styles.headerButtons}>
          <Button
            variant="contained"
            className={styles.signInButton}
            onClick={openSignInAuthMenu}
            endIcon={<DownArrow />}
          >
            Sign In
          </Button>
          <Menu anchorEl={signInAnchorEl} open={Boolean(signInAnchorEl)} onClose={closeSignInAuthMenu}>
            <MenuItem onClick={closeSignInAuthMenu}>Farmer</MenuItem>
            <MenuItem onClick={closeSignInAuthMenu}>Customer</MenuItem>
          </Menu>
          <Button
            variant="outlined"
            className={styles.signUpButton}
            onClick={openSignUpAuthMenu}
            endIcon={<DownArrow />}
          >
            Sign Up
          </Button>
          <Menu anchorEl={signUpAnchorEl} open={Boolean(signUpAnchorEl)} onClose={closeSignUpAuthMenu}>
            <MenuItem onClick={closeSignUpAuthMenu}>Farmer</MenuItem>
            <MenuItem onClick={closeSignUpAuthMenu}>Customer</MenuItem>
          </Menu>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className={styles.hero}
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(46, 125, 50, 0.8), rgba(219, 180, 0, 0.6))`,
        }}
      >
        <div className={styles.heroContent}>
          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Bridging the Gap Between{" "}
            <span className={styles.textHighlight}>Local Farmers</span> &{" "}
            <span className={styles.textHighlight}>Consumers</span>
          </motion.h1>

          <div className={styles.roleCards}>
            {roles.map((role, index) => (
              <motion.div
                key={index}
                className={styles.roleCard}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className={styles.roleIcon}>{role.icon}</div>
                <h3>{role.title}</h3>
                <motion.button className={styles.cardButton} whileHover={{ scale: 1.05 }}>
                  {role.action}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          className={styles.scrollIndicator}
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <DownArrow />
        </motion.div>
      </section>

      {/* Farm Showcase */}
      <section className={styles.farmShowcase}>
        {images.map((src, index) => (
          <motion.div
            key={index}
            className={styles.farmImageWrapper}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <img
              src={src}
              alt={`Farm product ${index + 1}`}
              className={styles.farmImage}
              loading="lazy"
            />
            <div className={styles.farmImageOverlay} />
          </motion.div>
        ))}
      </section>

      {/* Steps Section */}
      <section className={styles.flowSection} ref={stepsInViewRef}>
        <motion.h2
          className={styles.flowTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          How It Works
        </motion.h2>
        <div className={styles.flowSteps}>
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className={styles.step}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: areStepsInView ? 1 : 0,
                y: areStepsInView ? 0 : 20,
              }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              <div>{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>
          © 2025 <span className={styles.footerAccent}>FarmConnect</span>. Empowering Local Agriculture.
        </p>
      </footer>
    </div>
  );
};

export default memo(LandingPage);
